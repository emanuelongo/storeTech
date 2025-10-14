import { Module, forwardRef } from '@nestjs/common';

import { TypeOrmModule } from '@nestjs/typeorm';
import { Team } from './entities/team.entity';
import { TeamMember } from './entities/team-member.entity';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { UsersModule } from '../users/users.module';
import { UsersService } from '../users/users.service';
import { MembershipGuard } from 'src/common/guards/membership.guard';
import { ProjectsModule } from 'src/projects/projects.module';
import { TasksModule } from 'src/tasks/tasks.module';

@Module({
  imports: [TypeOrmModule.forFeature([Team, TeamMember]), forwardRef(() => ProjectsModule), forwardRef(() => TasksModule), UsersModule],
  providers: [TeamsService, MembershipGuard],
  controllers: [TeamsController],
  exports: [TeamsService, MembershipGuard],
})
export class TeamsModule {}
