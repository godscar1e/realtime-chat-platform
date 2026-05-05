import {
  Controller,
  Get,
  Param,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { CloudinaryService } from 'src/cloudinary/cloudinary.service';
import { ChatService } from './chat.service';

@Controller('chat')
export class ChatController {
  constructor(
    private readonly chatService: ChatService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Get('private/:userId')
  @UseGuards(JwtAuthGuard)
  async getPrivateChat(
    @CurrentUser('id') id: number,
    @Param('userId') otherUserId: number,
  ) {
    console.log('CurrentUser id:', id, 'Other user id:', otherUserId);
    return this.chatService.getOrCreatePrivateChat(id, otherUserId);
  }

  @Get('group')
  @UseGuards(JwtAuthGuard)
  async getGroupChat(@Query('userIds') userIds: string) {
    return this.chatService.getOrCreateGroupChat(userIds);
  }

  @Get('all')
  @UseGuards(JwtAuthGuard)
  async getChats(@CurrentUser('id') id: number) {
    return this.chatService.getChats(id);
  }

  @Post('upload-media')
  @UseInterceptors(FileInterceptor('file'))
  @UseGuards(JwtAuthGuard)
  async uploadMedia(@UploadedFile() file: any) {
    if (!file) throw new Error('No file provided');
    const result = await this.cloudinaryService.uploadChatMedia(file);

    return { secure_url: result.secure_url };
  }

  @Post('upload-voice')
  @UseInterceptors(FileInterceptor('file'))
  async uploadVoice(@UploadedFile() file: any) {
    const url = await this.cloudinaryService.uploadVoiceMessage(file);

    return { url }; // ✅ чисто string
  }
}
