import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';

@Injectable()
export class AuthService {
  constructor(private usersService: UsersService, private jwtService: JwtService) {}

  async validateUser(email: string, pass: string) {
    const user = await this.usersService.findByEmail(email);
    if (!user) return null;
    const match = await bcrypt.compare(pass, user.password);
    if (match) {
      const { password, ...rest } = user;
      return rest;
    }
    return null;
  }

  async login(email: string, password: string) {
    const valid = await this.validateUser(email, password);
    if (!valid) throw new UnauthorizedException('Credenciales inválidas');
    const payload = { sub: valid.id, email: valid.email };
    return { access_token: this.jwtService.sign(payload) };
  }
}
