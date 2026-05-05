import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Server } from 'socket.io';

@Injectable()
export class TypingService {
  constructor(private prisma: PrismaService) {}

  async getChatMemberIds(chatId: number, excludeUserId: number) {
    const members = await this.prisma.chatMember.findMany({
      where: { chatId },
      select: { userId: true },
    });

    return members.map((m) => m.userId).filter((id) => id !== excludeUserId);
  }

  async typingStart(
    server: Server,
    chatId: number,
    user: { id: number; name: string },
  ) {
    const members = await this.prisma.chatMember.findMany({
      where: { chatId },
      select: { userId: true },
    });

    for (const member of members) {
      if (member.userId === user.id) continue;

      server.to(`user_${member.userId}`).emit('typing_start', {
        chatId,
        userId: user.id,
        name: user.name,
      });
    }
  }

  // =========================
  // TYPING STOP
  // =========================
  async typingStop(server: Server, chatId: number, userId: number) {
    const members = await this.prisma.chatMember.findMany({
      where: { chatId },
      select: { userId: true },
    });

    for (const member of members) {
      if (member.userId === userId) continue;

      server.to(`user_${member.userId}`).emit('typing_stop', {
        chatId,
        userId,
      });
    }
  }
}
