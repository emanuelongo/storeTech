import { Body, Controller, Delete, Get, Param, Post, UseGuards, Request, NotFoundException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { InviteMemberDto } from './dto/invite-member.dto';
import { UsersService } from '../users/users.service';
import { LeaderGuard } from '../common/guards/leader.guard';
import { MembershipGuard } from '../common/guards/membership.guard';

@UseGuards(AuthGuard('jwt'))
@Controller('teams')
export class TeamsController {
  constructor(private teamsService: TeamsService, private usersService: UsersService) {}

  @Post()
  async create(@Body() dto: CreateTeamDto, @Request() req) {
    const team = await this.teamsService.create(dto.name, req.user.userId);
    return team;
  }

  @Post(':teamId/invite')
  @UseGuards(LeaderGuard)
  async invite(@Param('teamId') teamId: number, @Body() dto: InviteMemberDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new NotFoundException('usuario no encontrado');
    return this.teamsService.addMember(+teamId, user.id);
  }

  @Delete(':teamId/members/:memberId')
  @UseGuards(LeaderGuard)
  async removeMember(@Param('teamId') teamId: number, @Param('memberId') memberId: number) {
    return this.teamsService.removeMember(+teamId, +memberId);
  }

  @Get(':teamId')
  @UseGuards(MembershipGuard)
  async getTeam(@Param('teamId') teamId: number) {
    return this.teamsService.findById(+teamId);
  }
}
