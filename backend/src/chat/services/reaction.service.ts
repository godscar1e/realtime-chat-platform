import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'

@Injectable()
export class ReactionService {
  constructor(private prisma: PrismaService) {}

  async toggleReaction(messageId: number, userId: number, emoji: string) {
    const existing = await this.prisma.reaction.findUnique({
      where: {
        messageId_userId_emoji: {
          messageId,
          userId,
          emoji,
        },
      },
    });

    const message = await this.prisma.message.findUnique({
      where: { id: messageId },
      select: { chatId: true },
    });

    if (!message) return null;

    if (existing) {
      await this.prisma.reaction.delete({
        where: {
          messageId_userId_emoji: {
            messageId,
            userId,
            emoji,
          },
        },
      });

      return {
        type: 'removed',
        chatId: message.chatId,
        data: {
          messageId,
          emoji,
          userId,
        },
      };
    }

    await this.prisma.reaction.create({
      data: { messageId, userId, emoji },
    });

    return {
      type: 'added',
      chatId: message.chatId,
      data: {
        messageId,
        emoji,
        userId,
      },
    };
  }
}
