import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class MediaService {
  constructor(private prisma: PrismaService) {}

  async loadImages(chatId: number) {
    const images = await this.prisma.message.findMany({
      where: {
        chatId: Number(chatId),
        imageUrl: { not: null },
      },
      orderBy: { createdAt: 'asc' },
    });
    return images;
  }

  async loadVoiceMessages(chatId: number) {
    const voiceMessages = await this.prisma.message.findMany({
      where: {
        chatId: Number(chatId),
        audioUrl: { not: null },
      },
      orderBy: { createdAt: 'asc' },
    });
    return voiceMessages;
  }
}
