import { CloudinaryService } from './../cloudinary/cloudinary.service';
import {
  Controller,
  Get,
  HttpCode,
  HttpException,
  HttpStatus,
  Param,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { CurrentUser } from 'src/auth/decorators/user.decorator';
import { JwtAuthGuard } from 'src/auth/guards/jwt.guard';
import { UserService } from './user.service';
import { FileInterceptor } from '@nestjs/platform-express';
import { Auth } from 'src/auth/decorators/auth.decorators';

@Controller('user/profile')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@CurrentUser('id') id: number) {
    return this.userService.getMe(id);
  }

  @Get(':id')
  @HttpCode(200)
  @UseGuards(JwtAuthGuard)
  async getProfile(@CurrentUser('id') id: number) {
    return this.userService.getById(id);
  }

  @Get('name/:name')
  @UseGuards(JwtAuthGuard)
  async getByName(@Param('name') name: string) {
    return this.userService.getByName(name);
  }

  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('avatar'))
  async uploadAvatar(@CurrentUser('id') id: number, @UploadedFile() file: any) {
    if (!file)
      throw new HttpException('No file provided', HttpStatus.BAD_REQUEST);

    const result = await this.cloudinaryService.uploadImage(file);
    return this.userService.updateAvatar(id, result.secure_url);
  }
}
