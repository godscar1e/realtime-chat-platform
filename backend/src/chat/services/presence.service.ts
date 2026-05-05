import { Injectable } from '@nestjs/common';
import { Socket } from 'socket.io';
import * as cookie from 'cookie';
import { PrismaService } from 'src/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PresenceService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async handleConnection(client: Socket) {
    const cookies = cookie.parse(client.handshake.headers.cookie || '');
    const token = cookies['accessToken'];

    if (!token) throw new Error('No access token');

    const payload = await this.jwtService.verifyAsync(token, {
      secret: this.config.get('JWT_SECRET'),
    });

    await this.prisma.user.update({
      where: { id: payload.id },
      data: { isOnline: true },
    });

    return payload; // 👈 ВАЖНО
  }

  async handleDisconnect(userId: number) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        isOnline: false,
        lastSeen: new Date(),
      },
    });

    return {
      id: userId,
      lastSeen: new Date(),
    };
  }

  
}
