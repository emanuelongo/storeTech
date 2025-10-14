import { Body, Controller, Param, Post, UseGuards, Patch, Get, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TasksService } from './tasks.service';
import { CreateListDto } from './dto/create-list.dto';
import { CreateTaskDto } from './dto/create-task.dto';
import { MembershipGuard } from '../common/guards/membership.guard';
import { MoveTaskDto } from './dto/move-task.dto';
import { AssignTaskDto } from './dto/assign-task.dto';

@UseGuards(AuthGuard('jwt'))
@Controller()
export class TasksController {
  constructor(private tasksService: TasksService) {}

  @Post('projects/:projectId/lists')
  @UseGuards(MembershipGuard)
  async createList(@Param('projectId') projectId: number, @Body() dto: CreateListDto) {
    return this.tasksService.createList(+projectId, dto.name);
  }

  @Post('lists/:listId/tasks')
  @UseGuards(MembershipGuard)
  async createTask(@Param('listId') listId: number, @Body() dto: CreateTaskDto) {
    return this.tasksService.createTask(+listId, dto.title, dto.description, dto.assigneeIds);
  }

  @Patch('tasks/:taskId/assign')
  @UseGuards(MembershipGuard)
  async assign(@Param('taskId') taskId: number, @Body() dto: AssignTaskDto) {
    return this.tasksService.assign(+taskId, dto.assigneeIds);
  }

  @Patch('tasks/:taskId/move')
  @UseGuards(MembershipGuard)
  async move(@Param('taskId', ParseIntPipe) taskId: number, @Body() dto: MoveTaskDto) {
    return this.tasksService.moveTask(+taskId, dto.toListId);
  }

  @Get('projects/:projectId/lists')
  @UseGuards(MembershipGuard)
  async getLists(@Param('projectId') projectId: number) {
    return this.tasksService.findTasksByProject(+projectId);
  }
}
