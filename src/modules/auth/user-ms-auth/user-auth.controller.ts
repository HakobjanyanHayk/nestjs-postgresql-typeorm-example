import { Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard, CurrentUser, CurrentUserDto } from 'modules/auth/user-ms-auth';
import { UserService } from 'modules/user/user.service';
import { Request, Response } from 'express';
import { ConfigService } from '@nestjs/config';
import ms, { StringValue } from 'ms';
import { UserDto } from 'modules/user/dto/user.dto';
import { ApiHeader, ApiTags } from '@nestjs/swagger';
import { AuthService } from './user-auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from '../dto/login.dto';
import { SuperAdminAuthGuard } from '../super-admin-auth/super-admin-auth.guard';
import { EnvironmentVariables } from '@/src/env.validation';
import { urlPrefix } from '@/src/main';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';
import { DeviceId } from '@/src/common/decorators/get-device-id.decorator';
import { plainToInstanceTypeSafe } from '@/src/common/helpers/plain-to-instance-type-safe';

export const AuthControllerTag = 'Auth';

@Controller('auth')
@ApiTags(AuthControllerTag)
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
    private readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {}

  @ApiHeader({
    name: 'x-device-id',
    description: 'DeviceID required for authorization',
    required: true,
  })
  @UseGuards(SuperAdminAuthGuard)
  @Post('/register')
  async register(
    @Body() dto: RegisterDto,
    @DeviceId() deviceId: string,
    @Res() res: Response,
  ): Promise<void> {
    const { userId, ...tokens } = await this.authService.register(dto, deviceId);
    const user = plainToInstanceTypeSafe(UserDto, await this.userService.getCurrentUser(userId));

    this.setAuthCookies(res, tokens).send(user);
  }

  @Post('/login')
  @ApiHeader({
    name: 'x-device-id',
    description: 'DeviceID required for authorization',
    required: true,
  })
  @HttpCode(200)
  async login(
    @Body() dto: LoginDto,
    @DeviceId() deviceId: string,
    @Res() res: Response,
  ): Promise<void> {
    const { userId, ...tokens } = await this.authService.login(dto, deviceId);
    const user = plainToInstanceTypeSafe(UserDto, await this.userService.getCurrentUser(userId));

    this.setAuthCookies(res, tokens).send(user);
  }

  @Post('/refresh')
  @HttpCode(200)
  async refresh(@Res() res: Response, @Req() req: Request): Promise<void> {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Токен не установлен',
      });
    }

    const { userId, ...tokens } = await this.authService.refresh({ token: refreshToken });
    const user = plainToInstanceTypeSafe(UserDto, await this.userService.getCurrentUser(userId));

    this.setAuthCookies(res, tokens).send(user);
  }

  @UseGuards(AuthGuard)
  @Get('/me')
  async getCurrentUser(
    @CurrentUser()
    user: CurrentUserDto,
  ): Promise<UserDto> {
    return plainToInstanceTypeSafe(UserDto, await this.userService.getCurrentUser(user.id));
  }

  private getExpiresConfig(): { accessExpiresIn: number; refreshExpiresIn: number } {
    const refreshExpiresInString: StringValue =
      this.configService.get<StringValue>('JWT_REFRESH_EXPIRES_IN');

    const accessExpiresInString: StringValue =
      this.configService.get<StringValue>('JWT_EXPIRES_IN');

    const refreshExpiresIn = ms(refreshExpiresInString);
    const accessExpiresIn = ms(accessExpiresInString);

    return { accessExpiresIn, refreshExpiresIn };
  }

  private setAuthCookies(
    res: Response,
    { accessToken, refreshToken }: { accessToken: string; refreshToken: string },
  ): Response {
    const { accessExpiresIn, refreshExpiresIn } = this.getExpiresConfig();

    const secure = this.configService.get('AUTH_COOKIE_SECURE', { infer: true }) !== 'false';

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure,
      path: `/${urlPrefix}/auth/refresh`,
      maxAge: refreshExpiresIn,
    });

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure,
      maxAge: accessExpiresIn,
    });

    return res;
  }
}
