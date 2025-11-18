import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CacheService } from 'modules/_shared/cache/cache.service';
import { ConfigService } from '@nestjs/config';
import { AuthHelperService } from 'modules/auth/helpers/auth-helper.service';
import { RegisterDto } from './dto/register.dto';
import { UserService } from '../../user/user.service';
import { LoginDto } from '../dto/login.dto';
import { RefreshAuthDto } from '../dto/refresh-auth.dto';
import { EnvironmentVariables } from '@/src/env.validation';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';

@Injectable()
export class AuthService extends AuthHelperService {
  constructor(
    readonly userService: UserService,
    readonly jwtService: JwtService,
    readonly cacheService: CacheService,
    readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {
    super(jwtService, cacheService, configService);
  }

  async register(
    registerDto: RegisterDto,
    deviceId: string,
  ): Promise<{ accessToken: string; refreshToken: string; userId: string }> {
    const user = await this.userService.createOne(registerDto);

    const accessToken = await this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user, deviceId);

    await this.saveRefreshToken(user.id, deviceId, refreshToken);

    return { accessToken, refreshToken, userId: user.id };
  }

  async login(
    dto: LoginDto,
    deviceId: string,
  ): Promise<{ accessToken: string; refreshToken: string; userId: string }> {
    const user = await this.userService.getByEmail(dto.email);
    if (!user) {
      throw new DomoError(ResponseCodeEnum.ACCESS_DENIED, {
        message: 'Такого пользователя не существует',
      });
    }

    if (!(await this.validatePassword(dto.password, user.password))) {
      throw new DomoError(ResponseCodeEnum.INVALID_PASSWORD);
    }

    const accessToken = await this.generateAccessToken(user);
    const refreshToken = await this.generateRefreshToken(user, deviceId);

    await this.saveRefreshToken(user.id, deviceId, refreshToken);

    return { accessToken, refreshToken, userId: user.id };
  }

  async refresh(
    dto: RefreshAuthDto,
  ): Promise<{ accessToken: string; refreshToken: string; userId: string }> {
    const { token } = dto;

    const payload = await this.validateRefreshToken(token);
    if (!payload) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Недействителеный токен',
      });
    }

    const user = await this.userService.getById(payload.sub);
    if (!user) {
      throw new DomoError(ResponseCodeEnum.CONFLICT_WITH_CONTEXT, {
        message: 'Такого пользователя не существует',
      });
    }

    const accessToken = await this.generateAccessToken(user);

    return { accessToken, refreshToken: token, userId: user.id };
  }
}
