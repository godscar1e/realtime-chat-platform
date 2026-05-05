import { Injectable } from '@nestjs/common'
import { PrismaService } from 'src/prisma.service'

@Injectable()
export class ContactsService {
  constructor(private prisma: PrismaService) {}

  async getContactedUsers(userId: number) {
    const chats = await this.prisma.chat.findMany({
      where: {
        members: { some: { userId } },
      },
      include: {
        members: {
          include: { user: true },
        },
      },
    });

    const usersMap = new Map<number, any>();

    chats.forEach((chat) => {
      chat.members.forEach((m) => {
        if (m.userId !== userId) {
          usersMap.set(m.user.id, m.user);
        }
      });
    });

    return Array.from(usersMap.values());
  }
}
