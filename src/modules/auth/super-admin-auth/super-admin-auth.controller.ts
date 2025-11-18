import { Body, Controller, Get, HttpStatus, Post, Req, Res, UseGuards } from '@nestjs/common';
import { ApiHeader, ApiResponse, ApiTags } from '@nestjs/swagger';
import { SuperAdminService } from 'modules/super-admins/super-admins.service';
import { ConfigService } from '@nestjs/config';
import ms, { StringValue } from 'ms';
import { Request, Response } from 'express';
import { CurrentUser, CurrentUserDto } from 'modules/auth/user-ms-auth';
import { SuperAdminAuthGuard } from 'modules/auth/super-admin-auth/super-admin-auth.guard';
import { SuperAdminDto } from 'modules/super-admins/dto/super-admin.dto';
import { LoginDto } from '../dto/login.dto';
import { SuperAdminAuthService } from './super-admin-auth.service';
import { EnvironmentVariables } from '@/src/env.validation';
import { urlPrefix } from '@/src/main';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';
import { DeviceId } from '@/src/common/decorators/get-device-id.decorator';
import { plainToInstanceTypeSafe } from '@/src/common/helpers/plain-to-instance-type-safe';

export const SuperAdminAuthControllerTag = 'Super Admin Auth';

@Controller('super-admin/auth')
@ApiTags(SuperAdminAuthControllerTag)
export class SuperAdminAuthController {
  constructor(
    private readonly superAdminAuthService: SuperAdminAuthService,
    private readonly superAdminService: SuperAdminService,
    private readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {}

  @UseGuards(SuperAdminAuthGuard)
  @Get('/me')
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Получен авторизованный супер админ',
    type: SuperAdminDto,
  })
  async getCurrentUser(@CurrentUser() user: CurrentUserDto): Promise<SuperAdminDto> {
    return plainToInstanceTypeSafe(SuperAdminDto, await this.superAdminService.getMe(user.id));
  }

  @Post('/login')
  @ApiHeader({
    name: 'x-device-id',
    description: 'DeviceID required for authorization',
    required: true,
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Успешная авторизация',
    type: SuperAdminDto,
  })
  async login(
    @Body() dto: LoginDto,
    @DeviceId() deviceId: string,
    @Res() res: Response,
  ): Promise<void> {
    const { superAdminId, ...tokens } = await this.superAdminAuthService.login(dto, deviceId);
    const superAdmin = plainToInstanceTypeSafe(
      SuperAdminDto,
      await this.superAdminService.getByIdOrFail(superAdminId),
    );

    this.setAuthCookies(res, tokens).send(superAdmin);
  }

  @Post('/refresh')
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Токен обновлен',
    type: SuperAdminDto,
  })
  async refresh(
    @Res()
    res: Response,
    @Req()
    req: Request,
  ): Promise<void> {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Токен не установлен',
      });
    }

    const { superAdminId, ...tokens } = await this.superAdminAuthService.refresh({
      token: refreshToken,
    });

    const superAdmin = plainToInstanceTypeSafe(
      SuperAdminDto,
      await this.superAdminService.getByIdOrFail(superAdminId),
    );

    this.setAuthCookies(res, tokens).send(superAdmin);
  }

  private getExpiresConfig(): { accessExpiresIn: number; refreshExpiresIn: number } {
    const refreshExpiresInString = this.configService.get<StringValue>('JWT_REFRESH_EXPIRES_IN');
    const accessExpiresInString = this.configService.get<StringValue>('JWT_EXPIRES_IN');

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
      path: `/${urlPrefix}/super-admin/auth/refresh`,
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
