import { IsBoolean, IsString } from 'class-validator';

export class ChatDto {
  @IsBoolean()
  isGroup: boolean | undefined;

  @IsString()
  title?: string;
	
}
