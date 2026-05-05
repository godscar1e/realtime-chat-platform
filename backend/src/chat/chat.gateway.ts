import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ChatService } from './chat.service';
import { MessageService } from './services/message.service';
import { ReadStatusService } from './services/read-status.service';
import { ReactionService } from './services/reaction.service';
import { PresenceService } from './services/presence.service';
import { ChatLoader } from './services/chat.loader.service';
import { MediaService } from './services/media.service';
import { ContactsService } from './services/contacts/contacts.service';
import { TypingService } from './services/typing.service';
import { WsPublisher } from './ws-publisher.service';

@WebSocketGateway({
  cors: {
    origin: 'http://localhost:3000',
    credentials: true,
  },
})
export class ChatGateway implements OnGatewayConnection {
  constructor(
    private ws: WsPublisher,
    private chatService: ChatService,
    private messageService: MessageService,
    private presenceService: PresenceService,
    private readStatusService: ReadStatusService,
    private reactionService: ReactionService,
    private chatLoader: ChatLoader,
    private mediaService: MediaService,
    private contactsService: ContactsService,
    private typingServce: TypingService,
  ) {}

  @WebSocketServer()
  server!: Server;

  async handleConnection(client: Socket) {
    try {
      const user = await this.presenceService.handleConnection(client);

      client.data.user = user;

      client.join(`user_${user.id}`);

      client.broadcast.emit('user:online', user.id);

      console.log(`Connected: ${user.id}`);
    } catch {
      client.disconnect();
    }
  }

  async handleDisconnect(client: Socket) {
    const user = client.data.user;
    if (!user) return;

    const payload = await this.presenceService.handleDisconnect(user.id);

    client.broadcast.emit('user:offline', payload);
  }

  @SubscribeMessage('loadChats')
  async loadChats(@ConnectedSocket() client: Socket) {
    const userId = client.data.user?.id;

    if (!userId) return;

    const chats = await this.chatLoader.loadUserChats(userId);

    client.emit('loadChats', chats);
  }

  @SubscribeMessage('loadMessages')
  async loadMesssages(
    @ConnectedSocket() client: Socket,
    @MessageBody() chatId: number,
  ) {
    if (!chatId) {
      console.log('chatId undefined');
      return;
    }

    const userId = client.data.user?.id;
    const response = await this.messageService.loadMessages(chatId, userId);

    const messages = response.messages;

    client.emit('loadMessages', {
      messages: messages.map((m) => ({
        id: m.id,
        text: m.text,
        chatId: m.chatId,
        imageUrl: m.imageUrl,
        audioUrl: m.audioUrl,
        user: { id: m.user.id, name: m.user.name, avatarUrl: m.user.avatarUrl },
        reactions: m.reactions,
        createdAt: m.createdAt,
      })),
      lastReadAt: response?.lastReadAt || null,
    });
  }

  @SubscribeMessage('loadImages')
  async loadImages(
    @ConnectedSocket() client: Socket,
    @MessageBody() chatId: number,
  ) {
    if (!chatId) {
      console.log('chatId1 undefined');
      return;
    }

    const images = await this.mediaService.loadImages(chatId);

    client.emit('loadImages', {
      images: images.map((m) => ({
        id: m.id,
        imageUrl: m.imageUrl,
        createdAt: m.createdAt,
      })),
    });
  }

  @SubscribeMessage('loadVoiceMessages')
  async loadVoiceMessages(
    @ConnectedSocket() client: Socket,
    @MessageBody() chatId: number,
  ) {
    if (!chatId) {
      console.log('chatId2 undefined');
      return;
    }

    const voiceMessages = await this.mediaService.loadVoiceMessages(chatId);

    client.emit('loadVoiceMessages', {
      voiceMessages: voiceMessages.map((m) => ({
        id: m.id,
        audioUrl: m.audioUrl,
        createdAt: m.createdAt,
      })),
    });
  }

  @SubscribeMessage('loadContactedUsers')
  async loadContactedUsers(@ConnectedSocket() client: Socket) {
    const userId = client.data.user.id;

    const users = await this.contactsService.getContactedUsers(userId);

    client.emit('loadContactedUsers', users);
  }

  @SubscribeMessage('mark_seen')
  async markSeen(
    @ConnectedSocket() client: Socket,
    @MessageBody() chatId: number,
  ) {
    const userId = client.data.user.id;

    const updated = await this.readStatusService.markSeen(chatId, userId);

    const payload = {
      chatId,
      userId,
      lastReadAt: updated.lastReadAt,
    };

    this.ws.emitToChat(this.server, chatId, 'mark_seen_ack', payload);
  }

  @SubscribeMessage('join_chat')
  joinChat(@ConnectedSocket() client: Socket, @MessageBody() chatId: number) {
    if (!chatId) return;

    client.join(`chat_${chatId}`);
  }

  @SubscribeMessage('create_group')
  async createGroup(
    @ConnectedSocket() client: Socket,
    @MessageBody() userIds: string,
  ) {
    const currentUserId = client.data.user.id;

    const ids = [...userIds.split(',').map(Number), currentUserId];

    const chat = await this.chatService.getOrCreateGroupChat(ids.join(','));

    const members = await this.chatService.getChatMembers(chat.id);

    // 🔥 отправляем всем обновление
    for (const member of members) {
      this.ws.emitToUser(this.server, member.userId, 'chat_created', chat);
    }

    return chat;
  }

  @SubscribeMessage('typing_start')
  async typingStart(
    @ConnectedSocket() client: Socket,
    @MessageBody() chatId: number,
  ) {
    const user = client.data.user;

    return this.typingServce.typingStart(this.server, chatId, user);
  }

  @SubscribeMessage('typing_stop')
  async typingStop(
    @ConnectedSocket() client: Socket,
    @MessageBody() chatId: number,
  ) {
    const userId = client.data.user.id;

    return this.typingServce.typingStop(this.server, chatId, userId);
  }

  @SubscribeMessage('send_message')
  async sendMessage(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: any,
  ) {
    return this.messageService.sendMessage(
      this.server,
      client.data.user.id,
      payload,
    );
  }

  @SubscribeMessage('add_reaction')
  async addReaction(
    @ConnectedSocket() client: Socket,
    @MessageBody() { messageId, emoji }: { messageId: number; emoji: string },
  ) {
    const userId = client.data.user.id;

    const result = await this.reactionService.toggleReaction(
      messageId,
      userId,
      emoji,
    );

    if (!result) return;

    const event =
      result.type === 'removed' ? 'remove_reaction' : 'new_reaction';

    this.ws.emitToChat(this.server, result.chatId, event, result.data);
  }
}
