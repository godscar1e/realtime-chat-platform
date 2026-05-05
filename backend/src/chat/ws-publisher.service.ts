import { Injectable } from '@nestjs/common';
import { Server } from 'socket.io';

@Injectable()
export class WsPublisher {
  emitToChat(server: Server, chatId: number, event: string, data: any) {
    server.to(`chat_${chatId}`).emit(event, data);
  }

  emitToUser(server: Server, userId: number, event: string, data: any) {
    server.to(`user_${userId}`).emit(event, data);
  }
}
