import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Session } from './entities/session.entity';
import { Response } from './entities/response.entity';

@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Session)
    private sessionRepository: Repository<Session>,
    @InjectRepository(Response)
    private responseRepository: Repository<Response>,
  ) {}

  async createSession(prompt: string): Promise<Session> {
    const session = this.sessionRepository.create({
      prompt,
      status: 'active',
    });
    return await this.sessionRepository.save(session);
  }

  async getSession(id: string): Promise<Session> {
    return await this.sessionRepository.findOne({
      where: { id },
      relations: ['responses'],
    });
  }

  async getAllSessions(): Promise<Session[]> {
    return await this.sessionRepository.find({
      relations: ['responses'],
      order: { createdAt: 'DESC' },
    });
  }

  async updateSessionStatus(id: string, status: string): Promise<void> {
    await this.sessionRepository.update(id, { status });
  }

  async createResponse(
    sessionId: string,
    model: string,
  ): Promise<Response> {
    const session = await this.sessionRepository.findOne({
      where: { id: sessionId },
    });
    
    const response = this.responseRepository.create({
      session,
      model,
      content: '',
      status: 'pending',
    });
    
    return await this.responseRepository.save(response);
  }

  async updateResponse(
    id: string,
    data: Partial<Response>,
  ): Promise<void> {
    await this.responseRepository.update(id, data);
  }

  async appendResponseContent(
    id: string,
    chunk: string,
  ): Promise<void> {
    const response = await this.responseRepository.findOne({
      where: { id },
    });
    
    if (response) {
      response.content += chunk;
      await this.responseRepository.save(response);
    }
  }
}
