import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { formatChat } from '../utils/format-chat';

@Injectable()
export class ChatLoader {
  constructor(private prisma: PrismaService) {}

  async loadUserChats(userId: number) {
    const chats = await this.prisma.chat.findMany({
      where: {
        members: { some: { userId } },
      },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        messages: {
          take: 1,
          orderBy: { createdAt: 'desc' },
          include: {
            user: {
              select: { id: true, name: true },
            },
          },
        },
      },
    });

    return chats.map((chat) => formatChat(chat, userId));
  }
}
