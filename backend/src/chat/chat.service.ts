import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';

@Injectable()
export class ChatService {
  constructor(
    private prisma: PrismaService,
    private cloudinary: CloudinaryService,
  ) {}

  async getOrCreatePrivateChat(userId1: number, userId2: number) {
    const include = {
      members: {
        include: {
          user: true,
        },
      },
      messages: {
        include: {
          user: true,
        },
      },
    };

    let chat = await this.prisma.chat.findFirst({
      where: {
        isGroup: false,
        AND: [
          { members: { some: { userId: userId1 } } },
          { members: { some: { userId: userId2 } } },
        ],
      },
      include,
    });

    if (!chat) {
      chat = await this.prisma.chat.create({
        data: {
          isGroup: false,
          members: {
            createMany: {
              data: [{ userId: userId1 }, { userId: userId2 }],
            },
          },
        },
        include,
      });
    }

    return chat;
  }

  async getOrCreateGroupChat(userIds: string) {
    const ids = userIds.split(',').map(Number).sort();
    const hash = ids.sort().join('_');

    const include = {
      members: { include: { user: true } },
      messages: { include: { user: true } },
    };

    let groupChat = await this.prisma.chat.findFirst({
      where: {
        isGroup: true,
        groupHash: hash,
      },
      include,
    });

    if (!groupChat) {
      groupChat = await this.prisma.chat.create({
        data: {
          isGroup: true,
          groupHash: hash,
          members: {
            createMany: {
              data: ids.map((id) => ({ userId: id })),
            },
          },
        },
        include,
      });
    }

    return groupChat;
  }

  async getChats(userId: number) {
    return this.prisma.chat.findMany({
      where: {
        members: {
          some: { userId },
        },
        messages: {
          some: {},
        },
      },
      include: {
        members: {
          include: {
            user: true,
          },
        },
        messages: {
          take: 1,
          orderBy: {
            createdAt: 'desc',
          },
        },
      },
    });
  }

  async getChatMembers(chatId: number) {
    return this.prisma.chatMember.findMany({
      where: { chatId },
      select: { userId: true },
    });
  }

  async uploadMedia(file: any): Promise<string> {
    const result = await this.cloudinary.uploadChatMedia(file);

    return result.secure_url;
  }

  async uploadVoice(file: any): Promise<string> {
    console.log(file.mimetype, 'file.mimetype');
    return this.cloudinary.uploadVoiceMessage(file);
  }
}
