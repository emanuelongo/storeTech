import { Injectable, CanActivate, ExecutionContext, ForbiddenException, Inject, forwardRef } from '@nestjs/common';
import { ProjectsService } from '../../projects/projects.service';
import { TeamsService } from '../../teams/teams.service';
import { TasksService } from '../../tasks/tasks.service';

@Injectable()
export class MembershipGuard implements CanActivate {
  constructor(
    private teamsService: TeamsService,
    private projectsService: ProjectsService,
    @Inject(forwardRef(() => TasksService))
    private tasksService: TasksService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const user = req.user;
    if (!user) return false;

    const params = req.params || {};
    let teamId: number | null = null;

    if (params.teamId) teamId = Number(params.teamId);

    else if (params.projectId) {
      const project = await this.projectsService.findOneWithTeam(+params.projectId);
      if (!project) throw new ForbiddenException('Recurso no encontrado');
      teamId = project.team.id;
    }

    else if (params.listId) {
      const list = await this.tasksService.findListById(+params.listId);
      if (!list) throw new ForbiddenException('Recurso no encontrado');
      teamId = list.project.id;
    }

    else if (params.taskId) {
      const task = await this.tasksService.findById(+params.taskId);
      if (!task) throw new ForbiddenException('Recurso no encontrado');
      teamId = task.list.project.id;
    }

    if (!teamId) throw new ForbiddenException('No se pudo determinar el contexto del equipo');

    const isMember = await this.teamsService.isMember(teamId, user.userId);
    if (!isMember) throw new ForbiddenException('Prohibido - Usuario no es miembro del equipo');
    return true;
  }
}
