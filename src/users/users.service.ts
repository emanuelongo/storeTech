import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private userRepo: Repository<User>) {}

  async create(dto: CreateUserDto): Promise<User> {
    const exists = await this.userRepo.findOneBy({ email: dto.email });
    if (exists) throw new ConflictException('Email ya registrado');
    const salt = +(process.env.SALT_ROUNDS || 10);
    const hashed = await bcrypt.hash(dto.password, salt);
    const user = this.userRepo.create({ email: dto.email, password: hashed });
    return this.userRepo.save(user);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOneBy({ email });
  }

  async findById(id: number): Promise<User> {
    const u = await this.userRepo.findOneBy({ id });
    if (!u) throw new NotFoundException('Usuario no encontrado');
    return u;
  }
}
