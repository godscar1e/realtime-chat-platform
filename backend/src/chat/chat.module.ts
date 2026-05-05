import { PrismaService } from 'src/prisma.service';
import { ChatController } from './chat.controller';
import { ChatService } from './chat.service';
import { Module } from '@nestjs/common';
import { ChatGateway } from './chat.gateway';
import { AuthModule } from 'src/auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { CloudinaryModule } from 'src/cloudinary/cloudinary.module';
import { MessageService } from './services/message.service';
import { TypingService } from './services/typing.service';
import { ReadStatusService } from './services/read-status.service';
import { ReactionService } from './services/reaction.service';
import { PresenceService } from './services/presence.service';
import { ChatLoader } from './services/chat.loader.service';
import { MediaService } from './services/media.service';
import { ContactsService } from './services/contacts/contacts.service';
import { WsPublisher } from './ws-publisher.service';

@Module({
  imports: [AuthModule, ConfigModule, CloudinaryModule],
  controllers: [ChatController],
  providers: [
    WsPublisher,
    ChatService,
    PrismaService,
    ChatGateway,
    MessageService,
    PresenceService,
    TypingService,
    ChatLoader,
    ContactsService,
    MediaService,
    ReadStatusService,
    ReactionService,
  ],
})
export class ChatModule {}
