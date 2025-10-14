import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './entities/project.entity';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { TeamsModule } from '../teams/teams.module';
import { TasksModule } from 'src/tasks/tasks.module';
import { MembershipGuard } from 'src/common/guards/membership.guard';

@Module({
  imports: [TypeOrmModule.forFeature([Project]), forwardRef(() => TeamsModule), forwardRef(() => TasksModule)],
  providers: [ProjectsService, MembershipGuard],
  controllers: [ProjectsController],
  exports: [ProjectsService],
})
export class ProjectsModule {}
