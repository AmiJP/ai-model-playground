import { Controller, Post, Get, Body, Param, Sse, MessageEvent } from '@nestjs/common';
import { Observable, interval, from, concatMap } from 'rxjs';
import { SessionService } from './session.service';
import { AiService } from '../ai/ai.service';

@Controller('sessions')
export class SessionController {
  constructor(
    private readonly sessionService: SessionService,
    private readonly aiService: AiService,
  ) {}

  @Post()
  async createSession(@Body() body: { prompt: string }) {
    const session = await this.sessionService.createSession(body.prompt);
    return session;
  }

  @Get()
  async getAllSessions() {
    return await this.sessionService.getAllSessions();
  }

  @Get(':id')
  async getSession(@Param('id') id: string) {
    return await this.sessionService.getSession(id);
  }

  @Sse(':id/stream')
  async streamResponses(@Param('id') sessionId: string): Promise<Observable<MessageEvent>> {
    const session = await this.sessionService.getSession(sessionId);
    
    if (!session) {
      throw new Error('Session not found');
    }

    // Check if this session already has responses (i.e., it's a historical session)
    // If so, only poll without creating new responses
    const hasExistingResponses = session.responses && session.responses.length > 0;

    let responses = session.responses;

    // Only create new responses if this is a fresh session
    if (!hasExistingResponses) {
      // Get list of AI models to use
      const models = this.aiService.getAvailableModels();
      
      // Create response records for each model
      const responsePromises = models.map(model =>
        this.sessionService.createResponse(sessionId, model)
      );
      responses = await Promise.all(responsePromises);

      // Start streaming from all models simultaneously
      const streamPromises = responses.map(async (response) => {
      const startTime = Date.now();
      let tokenCount = 0;
      
      try {
        await this.sessionService.updateResponse(response.id, { status: 'streaming' });
        
        const stream = await this.aiService.streamCompletion(
          response.model,
          session.prompt
        );

        for await (const chunk of stream) {
          if (chunk) {
            await this.sessionService.appendResponseContent(response.id, chunk);
            tokenCount += chunk.split(' ').length; // Rough token estimate
          }
        }

        const responseTime = Date.now() - startTime;
        const estimatedCost = this.aiService.calculateCost(response.model, tokenCount);

        await this.sessionService.updateResponse(response.id, {
          status: 'completed',
          responseTime,
          tokenCount,
          estimatedCost,
        });
      } catch (error) {
        await this.sessionService.updateResponse(response.id, {
          status: 'error',
          errorMessage: error.message,
        });
      }
      });

      // Don't wait for all to complete
      Promise.all(streamPromises).then(() => {
        this.sessionService.updateSessionStatus(sessionId, 'completed');
      });
    }

    // Return SSE stream that polls the database
    return interval(200).pipe(
      concatMap(async () => {
        const updatedSession = await this.sessionService.getSession(sessionId);
        return { data: updatedSession };
      })
    );
  }
}
