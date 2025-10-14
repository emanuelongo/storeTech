import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn } from 'typeorm';
import { TeamMember } from './team-member.entity';
import { Project } from '../../projects/entities/project.entity';

@Entity('teams')
export class Team {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  leaderId: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @OneToMany(() => TeamMember, (tm) => tm.team, { cascade: true })
  members: TeamMember[];

  @OneToMany(() => Project, (p) => p.team)
  projects: Project[];
}
