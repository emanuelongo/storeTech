import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './entities/project.entity';
import { Team } from '../teams/entities/team.entity';
import { TeamsService } from '../teams/teams.service';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project) private repo: Repository<Project>,
    private teamsService: TeamsService,
  ) {}

  async create(teamId: number, name: string): Promise<Project> {
    const team = await this.teamsService.findById(teamId);
    const p = this.repo.create({ name, team });
    return this.repo.save(p);
  }

  async findOneWithTeam(id: number): Promise<Project> {
    const p = await this.repo.findOne({ where: { id }, relations: ['team'] });
    if (!p) throw new NotFoundException('Proyecto no encontrado');
    return p;
  }

  async findByIdWithLists(id: number): Promise<Project> {
    const p = await this.repo.findOne({ where: { id }, relations: ['lists'] });
    if (!p) throw new NotFoundException('Proyecto no encontrado');
    return p;
  }
}
