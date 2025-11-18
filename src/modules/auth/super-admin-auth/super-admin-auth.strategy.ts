import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { SuperAdminService } from 'modules/super-admins/super-admins.service';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';
import { CurrentUserDto } from '../dto/current-user.dto';
import { Strategies } from '../common-auth.strategies';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';

@Injectable()
export class SuperAdminAuthStrategy extends PassportStrategy(
  Strategy,
  Strategies.SUPER_ADMIN_STRATEGY,
) {
  constructor(
    private readonly superAdminService: SuperAdminService,
    { secretOrKey }: { secretOrKey: string },
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([(req) => req.cookies?.accessToken]),
      ignoreExpiration: false,
      secretOrKey,
    });
  }

  async validate(payload: JwtPayloadDto): Promise<CurrentUserDto> {
    // TODO: check via Redis, if too slow
    // const user = await this.userService.getByIdOrFail(payload.sub);

    // if (!user) {
    //   throw new UnauthorizedException('User not found');
    // }

    if (!payload.exp) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Отсутствует срок действия токена',
      });
    }

    return { id: payload.sub };
  }
}
