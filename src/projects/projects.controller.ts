import { Body, Controller, Post, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { MembershipGuard } from '../common/guards/membership.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('teams/:teamId/projects')
export class ProjectsController {
  constructor(private projectsService: ProjectsService) {}

  @Post()
  @UseGuards(MembershipGuard)
  async create(@Param('teamId') teamId: number, @Body() dto: CreateProjectDto) {
    return this.projectsService.create(+teamId, dto.name);
  }
}
