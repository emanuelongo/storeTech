import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn } from 'typeorm';
import { Team } from '../../teams/entities/team.entity';
import { TaskList } from '../../tasks/entities/task-list.entity';

@Entity('projects')
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @ManyToOne(() => Team, team => team.projects, { onDelete: 'CASCADE' })
  team: Team;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => TaskList, tl => tl.project, { cascade: true })
  lists: TaskList[];
}
