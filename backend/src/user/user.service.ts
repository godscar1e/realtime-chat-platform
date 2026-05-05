import { Injectable, NotFoundException } from '@nestjs/common';
import { hash } from 'argon2';
import { RegisterDto } from 'src/auth/dto/register.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async create(dto: RegisterDto) {
    const user = {
      email: dto.email,
      name: dto.name,
      password: await hash(dto.password),
    };

    const createdUser = await this.prisma.user.create({
      data: user,
    });

    return createdUser;
  }

  async getMe(id: number) {
    console.log('id', id);
    const profile = await this.getById(id);
    if (!profile) throw new NotFoundException('User not found');
    const { password, ...rest } = profile;
    return { user: rest };
  }

  async getById(id: number) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }

  async getByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
    });
  }

  async getByName(name: string) {
    return this.prisma.user.findUnique({
      where: { name },
      select: {
        id: true,
        email: true,
        name: true,
      },
    });
  }

  async updateAvatar(id: number, avatarUrl: string) {
    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: { avatarUrl },
    });
    const { password, ...rest } = updatedUser;
    return { user: rest };
  }
}
