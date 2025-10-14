import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from './entities/comment.entity';
import { TasksService } from '../tasks/tasks.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment) private commentRepo: Repository<Comment>,
    private tasksService: TasksService,
    private usersService: UsersService,
  ) {}

  async addComment(taskId: number, userId: number, text: string) {
    const task = await this.tasksService.findById(taskId);
    const user = await this.usersService.findById(userId);
    const comment = this.commentRepo.create({ text, task, author: user });
    return this.commentRepo.save(comment);
  }
}
