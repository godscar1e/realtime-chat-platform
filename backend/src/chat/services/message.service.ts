import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { Server } from 'socket.io';
import { formatMessage } from '../utils/format-message';

@Injectable()
export class MessageService {
  constructor(private prisma: PrismaService) {}

  async loadMessages(chatId: number, userId: number) {
    const chatMember = await this.prisma.chatMember.findUnique({
      where: {
        chatId_userId: { chatId, userId },
      },
      select: {
        lastReadAt: true,
      },
    });

    const messages = await this.prisma.message.findMany({
      where: { chatId },
      orderBy: { createdAt: 'asc' },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatarUrl: true,
          },
        },
        reactions: {
          select: {
            emoji: true,
            userId: true,
          },
        },
      },
    });

    return {
      messages: messages.map(formatMessage),
      lastReadAt: chatMember?.lastReadAt || null,
    };
  }

  async sendMessage(server: Server, userId: number, payload: any) {
    const message = await this.prisma.message.create({
      data: {
        chatId: Number(payload.chatId),
        userId,
        text: payload.text || '',
        imageUrl: payload.imageUrl || null,
        audioUrl: payload.audioUrl || null,
        type: payload.type,
      },
      include: {
        user: true,
      },
    });

    const formattedMessage = formatMessage(message);

    const members = await this.prisma.chatMember.findMany({
      where: {
        chatId: Number(payload.chatId),
      },
      select: {
        userId: true,
      },
    });

    for (const member of members) {
      server.to(`user_${member.userId}`).emit('new_message', formattedMessage);
    }

    return formattedMessage;
  }
}
