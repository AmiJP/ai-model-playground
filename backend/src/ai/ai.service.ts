import { Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class AiService {
  private groq: Groq;
  private models: string[];

  constructor() {
    // Initialize AI clients
    this.models = [];

    if (process.env.GROQ_API_KEY) {
      this.groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
      });
      // Only using verified working Groq models
      this.models.push('llama-3.1-8b-instant', 'gemma2-9b-it');
    }

    if (this.models.length === 0) {
      console.warn('⚠️  No AI API keys configured. Please set GROQ_API_KEY');
    }
  }

  getAvailableModels(): string[] {
    return this.models;
  }

  async *streamCompletion(model: string, prompt: string): AsyncGenerator<string> {
    try {
      if (model.includes('llama') || model.includes('gemma')) {
        yield* this.streamGroq(model, prompt);
      } else {
        throw new Error(`Unknown model: ${model}`);
      }
    } catch (error) {
      if (error.status === 429 || error.statusCode === 429) {
        throw new Error('Rate limit exceeded. Please try again later.');
      }
      throw error;
    }
  }

  private async *streamGroq(model: string, prompt: string): AsyncGenerator<string> {
    const stream = await this.groq.chat.completions.create({
      model: model,
      messages: [{ role: 'user', content: prompt }],
      stream: true,
      max_tokens: 1000,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        yield content;
      }
    }
  }

  calculateCost(model: string, tokenCount: number): number {
    // All Groq models are FREE, so return $0
    const costPer1k = {
      'llama-3.1-8b-instant': 0.0,
      'gemma2-9b-it': 0.0,
    };

    const rate = costPer1k[model] || 0.0;
    return (tokenCount / 1000) * rate;
  }
}
