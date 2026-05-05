import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ReadStatusService {
  constructor(private prisma: PrismaService) {}

  async markSeen(chatId: number, userId: number) {
    return this.prisma.chatMember.update({
      where: {
        chatId_userId: { chatId, userId },
      },
      data: {
        lastReadAt: new Date(),
      },
    });
  }
}
