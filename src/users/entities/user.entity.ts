import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { TeamMember } from '../../teams/entities/team-member.entity';
import { TaskAssignee } from '../../tasks/entities/task-assignee.entity';
import { Comment } from '../../comments/entities/comment.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ default: 'user' })
  role: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => TeamMember, tm => tm.user)
  teamMemberships: TeamMember[];

  @OneToMany(() => TaskAssignee, ta => ta.user)
  taskAssignments: TaskAssignee[];

  @OneToMany(() => Comment, c => c.author)
  comments: Comment[];
}
