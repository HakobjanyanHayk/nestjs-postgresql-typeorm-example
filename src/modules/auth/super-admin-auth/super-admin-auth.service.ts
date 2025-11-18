import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CacheService } from 'modules/_shared/cache/cache.service';
import { SuperAdminService } from 'modules/super-admins/super-admins.service';
import { ConfigService } from '@nestjs/config';
import { AuthHelperService } from 'modules/auth/helpers/auth-helper.service';
import { RefreshAuthDto } from '../dto/refresh-auth.dto';
import { LoginDto } from '../dto/login.dto';
import { EnvironmentVariables } from '@/src/env.validation';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';

@Injectable()
export class SuperAdminAuthService extends AuthHelperService {
  constructor(
    readonly superAdminService: SuperAdminService,
    readonly jwtService: JwtService,
    readonly cacheService: CacheService,
    readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {
    super(jwtService, cacheService, configService);
  }

  async login(
    dto: LoginDto,
    deviceId: string,
  ): Promise<{ accessToken: string; refreshToken: string; superAdminId: string }> {
    const superAdmin = await this.superAdminService.getByEmail(dto.email);
    if (!superAdmin) {
      throw new DomoError(ResponseCodeEnum.CONFLICT_WITH_CONTEXT, {
        message: 'Такого пользователя не существует',
      });
    }

    if (!(await this.validatePassword(dto.password, superAdmin.password))) {
      throw new DomoError(ResponseCodeEnum.INVALID_PASSWORD);
    }

    const accessToken = await this.generateAccessToken(superAdmin);
    const refreshToken = await this.generateRefreshToken(superAdmin, deviceId);

    await this.saveRefreshToken(superAdmin.id, deviceId, refreshToken);

    return { accessToken, refreshToken, superAdminId: superAdmin.id };
  }

  async refresh(
    dto: RefreshAuthDto,
  ): Promise<{ accessToken: string; refreshToken: string; superAdminId: string }> {
    const { token } = dto;

    const payload = await this.validateRefreshToken(token);
    if (!payload) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Недействителеный токен',
      });
    }

    const superAdmin = await this.superAdminService.getById(payload.sub);
    if (!superAdmin) {
      throw new DomoError(ResponseCodeEnum.CONFLICT_WITH_CONTEXT, {
        message: 'Такого пользователя не существует',
      });
    }

    const accessToken = await this.generateAccessToken(superAdmin);

    return { accessToken, refreshToken: token, superAdminId: superAdmin.id };
  }
}
