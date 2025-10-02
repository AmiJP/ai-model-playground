import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Session } from './session.entity';

@Entity()
export class Response {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  model: string;

  @Column('text')
  content: string;

  @Column({ type: 'float', nullable: true })
  responseTime: number; // in milliseconds

  @Column({ type: 'integer', nullable: true })
  tokenCount: number;

  @Column({ type: 'float', nullable: true })
  estimatedCost: number;

  @Column({ default: 'pending' })
  status: string; // pending, streaming, completed, error

  @Column({ type: 'text', nullable: true })
  errorMessage: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Session, (session) => session.responses)
  session: Session;
}
