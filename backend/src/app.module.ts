import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SessionModule } from './session/session.module';
import { AiModule } from './ai/ai.module';
import { Session } from './session/entities/session.entity';
import { Response } from './session/entities/response.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: process.env.DATABASE_PATH || './data/playground.db',
      entities: [Session, Response],
      synchronize: true,
    }),
    SessionModule,
    AiModule,
  ],
})
export class AppModule {}
