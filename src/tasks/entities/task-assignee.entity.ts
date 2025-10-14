import { Entity, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Task } from './task.entity';
import { User } from '../../users/entities/user.entity';

@Entity('task_assignees')
export class TaskAssignee {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Task, task => task.assignees, { onDelete: 'CASCADE' })
  task: Task;

  @ManyToOne(() => User, user => user.taskAssignments, { onDelete: 'CASCADE' })
  user: User;
}
