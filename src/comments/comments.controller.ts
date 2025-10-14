import { Body, Controller, Param, Post, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { MembershipGuard } from '../common/guards/membership.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('tasks/:taskId/comments')
export class CommentsController {
  constructor(private commentsService: CommentsService) {}

  @Post()
  @UseGuards(MembershipGuard)
  async add(@Param('taskId') taskId: number, @Body() dto: CreateCommentDto, @Request() req) {
    return this.commentsService.addComment(+taskId, req.user.userId, dto.text);
  }
}
