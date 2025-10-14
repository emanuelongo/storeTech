import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskList } from './entities/task-list.entity';
import { Task } from './entities/task.entity';
import { TaskAssignee } from './entities/task-assignee.entity';
import { ProjectsService } from '../projects/projects.service';
import { TeamsService } from '../teams/teams.service';
import { UsersService } from '../users/users.service';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskList) private listRepo: Repository<TaskList>,
    @InjectRepository(Task) private taskRepo: Repository<Task>,
    @InjectRepository(TaskAssignee) private taRepo: Repository<TaskAssignee>,
    private projectsService: ProjectsService,
    private teamsService: TeamsService,
    private usersService: UsersService,
  ) {}

  async createList(projectId: number, name: string): Promise<TaskList> {
    const project = await this.projectsService.findOneWithTeam(projectId);
    const list = this.listRepo.create({ name, project });
    return this.listRepo.save(list);
  }

  async findListById(id: number): Promise<TaskList> {
    const l = await this.listRepo.findOne({ where: { id }, relations: ['project', 'project.team'] });
    if (!l) throw new NotFoundException('List not found');
    return l;
  }

  async createTask(listId: number, title: string, description: string | undefined, assigneeIds?: number[]) {
    const list = await this.findListById(listId);
    const teamId = list.project.team.id;

    const assigneesEntities: User[] = [];
    if (assigneeIds && assigneeIds.length) {
      for (const uid of assigneeIds) {
        const isMember = await this.teamsService.isMember(teamId, uid);
        if (!isMember) throw new BadRequestException(`Usuario ${uid} no es un miembro del equipo`);
        const user = await this.usersService.findById(uid);
        assigneesEntities.push(user);
      }
    }

    const task = this.taskRepo.create({ title, description, list });
    const saved = await this.taskRepo.save(task);

    // create TaskAssignee rows
    if (assigneesEntities.length) {
      for (const user of assigneesEntities) {
        const ta = this.taRepo.create({ task: saved, user });
        await this.taRepo.save(ta);
      }
    }

    return this.taskRepo.findOne({ where: { id: saved.id }, relations: ['assignees', 'assignees.user', 'list'] });
  }

  async findById(id: number) {
    const t = await this.taskRepo.findOne({ where: { id }, relations: ['list','list.project','list.project.team','assignees','assignees.user'] });
    if (!t) throw new NotFoundException('Task not found');
    return t;
  }

  async assign(taskId: number, assigneeIds: number[]) {
    const task = await this.findById(taskId);
    const teamId = task.list.project.team.id;

    // clear existing assignees
    await this.taRepo.delete({ task: { id: taskId } });

    for (const uid of assigneeIds) {
      const isMember = await this.teamsService.isMember(teamId, uid);
      if (!isMember) throw new BadRequestException(`Usuario ${uid} no es un miembro del equipo`);
      const user = await this.usersService.findById(uid);
      const ta = this.taRepo.create({ task, user });
      await this.taRepo.save(ta);
    }

    return this.findById(taskId);
  }

  async moveTask(taskId: number, toListId: number) {
    const task = await this.findById(taskId);
    const toList = await this.findListById(toListId);

    // must be same project -> same team
    if (task.list.project.id !== toList.project.id) throw new BadRequestException('No puede mover la tarea a una lista en otro proyecto');

    task.list = toList;
    await this.taskRepo.save(task);
    return this.findById(taskId);
  }

  async findTasksByProject(projectId: number) {
    const p = await this.projectsService.findByIdWithLists(projectId);
    // return tasks for lists
    const lists = await this.listRepo.find({ where: { project: { id: projectId } }, relations: ['tasks','tasks.assignees','tasks.assignees.user']});
    return lists;
  }
}
