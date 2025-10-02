import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Response } from './response.entity';

@Entity()
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('text')
  prompt: string;

  @Column({ default: 'active' })
  status: string; // active, completed, error

  @CreateDateColumn()
  createdAt: Date;

  @OneToMany(() => Response, (response) => response.session, { cascade: true })
  responses: Response[];
}
