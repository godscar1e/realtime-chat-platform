import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Response } from 'express';
import { AuthDto } from './dto/auth.dto';
import { RegisterDto } from './dto/register.dto';
import { UserService } from 'src/user/user.service';
import { verify } from 'argon2';

@Injectable()
export class AuthService {
  EXPIRE_DAY_REFRESH_TOKEN = 1;
  REFRESH_TOKEN_NAME = 'refreshToken';

  constructor(
    private jwt: JwtService,
    private userService: UserService,
  ) {}

  async login(dto: AuthDto) {
    console.log('login', dto);
    const { password, ...user } = await this.validateUser(dto);
    const tokens = this.issueTokens(user.id, user.name);
    return {
      user,
      ...tokens,
    };
  }

  async register(dto: RegisterDto) {
    console.log('registerDto:', dto);

    const oldUser = await this.userService.getByEmail(dto.email);
    if (oldUser) throw new BadRequestException('User already exists');

    const userData = {
      email: dto.email,
      password: dto.password,
      name: dto.name,
    };

    const { password, ...user } = await this.userService.create(userData);
    const tokens = this.issueTokens(user.id, user.name);
    return {
      user,
      ...tokens,
    };
  }

  async getNewTokens(refreshToken: string) {
    const result = await this.jwt.verifyAsync(refreshToken);
    if (!result) throw new BadRequestException('Invalid refresh token');

    const foundUser = await this.userService.getById(result.id);
    if (!foundUser) throw new BadRequestException('User not found');

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...user } = foundUser;
    const tokens = this.issueTokens(user.id, user.name);
    return {
      user,
      ...tokens,
    };
  }

  private issueTokens(userId: number, name: string) {
    const data = {
      id: userId,
      name,
    };

    const accessToken = this.jwt.sign(data, {
      expiresIn: '24h',
    });

    const refreshToken = this.jwt.sign(data, {
      expiresIn: '7d',
    });

    return { accessToken, refreshToken };
  }

  public generateTokens(userId: number, name: string) {
    return this.issueTokens(userId, name);
  }

  private async validateUser(dto: AuthDto) {
    const user = await this.userService.getByEmail(dto.email);
    if (!user) throw new BadRequestException('User not found');

    const isValid = await verify(user.password, dto.password);
    if (!isValid) throw new BadRequestException('Invalid password');

    return user;
  }

  addAccessTokenToResponse(res: Response, accessToken: string) {
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
    });
  }

  addRefreshTokenToResponse(res: Response, refreshToken: string) {
    const expiresIn = new Date();
    expiresIn.setDate(expiresIn.getDate() + this.EXPIRE_DAY_REFRESH_TOKEN);

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      expires: expiresIn,
    });
  }
  removeRefreshTokenFromResponse(res: Response) {
    res.cookie(this.REFRESH_TOKEN_NAME, '', {
      httpOnly: true,
      domain: 'localhost',
      expires: new Date(0),
      secure: false, /// проверить
      // lax if production
      sameSite: 'none',
    });
  }
}
