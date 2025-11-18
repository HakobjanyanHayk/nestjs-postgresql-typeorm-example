import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { CacheService } from 'modules/_shared/cache/cache.service';
import { randomUUID } from 'node:crypto';
import { JwtPayloadDto } from 'modules/auth/user-ms-auth';
import { ConfigService } from '@nestjs/config';
import { validate } from 'class-validator';
import ms, { StringValue } from 'ms';
import * as bcrypt from 'bcrypt';
import { RefreshTokenPayloadDto } from '../dto/refresh-token.payload.dto';
import { EnvironmentVariables } from '@/src/env.validation';
import { plainToInstanceTypeSafe } from '@/src/common/helpers/plain-to-instance-type-safe';
import { jsonify } from '@/src/common/helpers/jsonify';

export const refreshTokenCacheKey = 'refreshToken';

@Injectable()
export class AuthHelperService {
  constructor(
    protected readonly jwtService: JwtService,
    protected readonly cacheService: CacheService,
    protected readonly configService: ConfigService<EnvironmentVariables, true>,
  ) {}

  protected async generateAccessToken(item: { id: string; email: string }): Promise<string> {
    const expiresInString: StringValue = this.configService.get('JWT_EXPIRES_IN');
    const expiresIn = Math.floor(ms(expiresInString) / 1000);

    const payload = plainToInstanceTypeSafe(JwtPayloadDto, {
      email: item.email,
      sub: item.id,
      exp: Math.floor(Date.now() / 1000) + expiresIn,
    });

    return this.jwtService.sign(jsonify(payload), { secret: this.configService.get('JWT_SECRET') });
  }

  protected async generateRefreshToken(item: { id: string }, deviceId: string): Promise<string> {
    const payload: RefreshTokenPayloadDto = {
      id: randomUUID(),
      sub: item.id,
      deviceId,
    };

    return this.jwtService.sign(jsonify(payload), { secret: this.configService.get('JWT_SECRET') });
  }

  protected async validateRefreshToken(token: string): Promise<RefreshTokenPayloadDto | null> {
    const rawPayload = this.jwtService.decode(token) as RefreshTokenPayloadDto;
    if (!rawPayload) {
      return null;
    }

    const payload = plainToInstanceTypeSafe(RefreshTokenPayloadDto, rawPayload);
    const validationErrors = await validate(payload);
    if (validationErrors.length > 0) {
      return null;
    }

    const storedToken = await this.getRefreshToken(payload.sub, payload.deviceId);
    if (!storedToken) {
      return null;
    }

    return token === storedToken ? payload : null;
  }

  protected async getRefreshToken(userId: string, deviceId: string): Promise<string | null> {
    return this.cacheService.get(`${refreshTokenCacheKey}:${userId}:${deviceId}`);
  }

  protected async saveRefreshToken(
    userId: string,
    deviceId: string,
    refreshToken: string,
  ): Promise<void> {
    const expiresInString = this.configService.get<StringValue>('JWT_REFRESH_EXPIRES_IN');
    const expiresIn = Math.floor(ms(expiresInString) / 1000);

    await this.cacheService.setWithExpiry(
      `${refreshTokenCacheKey}:${userId}:${deviceId}`,
      refreshToken,
      expiresIn,
    );
  }

  protected async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  async clearRefreshTokens(userId: string, deviceId?: string): Promise<void> {
    if (deviceId) {
      // If a specific deviceId is provided, remove the corresponding refresh token
      await this.cacheService.delete(`${refreshTokenCacheKey}:${userId}:${deviceId}`);
    } else {
      // If no deviceId is provided, remove all refresh tokens for the user
      const keys = await this.cacheService.getByPattern(`${refreshTokenCacheKey}:${userId}:*`);
      if (keys.length > 0) {
        await this.cacheService.delete(...keys);
      }
    }
  }
}
