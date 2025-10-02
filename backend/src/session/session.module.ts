import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionController } from './session.controller';
import { SessionService } from './session.service';
import { Session } from './entities/session.entity';
import { Response } from './entities/response.entity';
import { AiModule } from '../ai/ai.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Session, Response]),
    AiModule,
  ],
  controllers: [SessionController],
  providers: [SessionService],
})
export class SessionModule {}
