import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Team } from './entities/team.entity';
import { TeamMember } from './entities/team-member.entity';
import { UsersService } from '../users/users.service';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team) private readonly teamRepo: Repository<Team>,
    @InjectRepository(TeamMember) private readonly tmRepo: Repository<TeamMember>,
    private readonly usersService: UsersService,
  ) {}

  async create(name: string, leaderId: number): Promise<Team> {
    const team = this.teamRepo.create({ name, leaderId });
    const saved = await this.teamRepo.save(team);
    // add leader as member
    const leader = await this.usersService.findById(leaderId);
    const tm = this.tmRepo.create({ team: saved, user: leader, role: 'leader' });
    await this.tmRepo.save(tm);
    return saved;
  }

  async findById(id: number): Promise<Team> {
    const t = await this.teamRepo.findOne({ where: { id }, relations: ['members', 'members.user'] });
    if (!t) throw new NotFoundException('Equipo no encontrado');
    return t;
  }

  async addMember(teamId: number, userId: number): Promise<TeamMember> {
    const team = await this.teamRepo.findOneBy({ id: teamId });
    if (!team) throw new NotFoundException('Equipo no encontrado');
    const user = await this.usersService.findById(userId);
    const already = await this.tmRepo.findOne({ where: { team: { id: teamId }, user: { id: userId } } });
    if (already) throw new BadRequestException('Usuario ya es miembro');
    const tm = this.tmRepo.create({ team, user, role: 'member' });
    return this.tmRepo.save(tm);
  }

  async removeMember(teamId: number, memberId: number) {
    const tm = await this.tmRepo.findOne({ where: { id: memberId }, relations: ['team'] });
    if (!tm || tm.team.id !== teamId) throw new NotFoundException('Relación de miembro no encontrada');
    return this.tmRepo.remove(tm);
  }

  async isMember(teamId: number, userId: number): Promise<boolean> {
    const tm = await this.tmRepo.findOne({ where: { team: { id: teamId }, user: { id: userId } } });
    return !!tm;
  }

  async isLeader(teamId: number, userId: number): Promise<boolean> {
    const team = await this.teamRepo.findOneBy({ id: teamId });
    if (!team) throw new NotFoundException('Equipo no encontrado');
    return team.leaderId === userId;
  }

  async findMemberByUserAndTeam(teamId: number, userId: number): Promise<TeamMember | null> {
    return this.tmRepo.findOne({ where: { team: { id: teamId }, user: { id: userId } }, relations: ['user', 'team'] });
  }
}
