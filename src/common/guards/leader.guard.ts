import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { TeamsService } from '../../teams/teams.service';

@Injectable()
export class LeaderGuard implements CanActivate {
  constructor(private teamsService: TeamsService) {}

  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const user = req.user;
    const { teamId } = req.params;
    if (!teamId) throw new ForbiddenException('TeamId required');
    const isLeader = await this.teamsService.isLeader(+teamId, user.userId);
    if (!isLeader) throw new ForbiddenException('Only team leader allowed');
    return true;
  }
}
