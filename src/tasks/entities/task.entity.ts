import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { TaskList } from './task-list.entity';
import { TaskAssignee } from './task-assignee.entity';
import { Comment } from '../../comments/entities/comment.entity';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => TaskList, list => list.tasks, { onDelete: 'CASCADE' })
  list: TaskList;

  @OneToMany(() => TaskAssignee, ta => ta.task, { cascade: true })
  assignees: TaskAssignee[];

  @OneToMany(() => Comment, c => c.task)
  comments: Comment[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'datetime', nullable: true })
  updatedAt: Date;
}
