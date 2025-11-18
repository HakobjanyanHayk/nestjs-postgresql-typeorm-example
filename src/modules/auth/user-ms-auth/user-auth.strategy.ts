import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserService } from 'modules/user/user.service';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';
import { CurrentUserDto } from '../dto/current-user.dto';
import { Strategies } from '../common-auth.strategies';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';

@Injectable()
export class UserAuthStrategy extends PassportStrategy(Strategy, Strategies.USER_STRATEGY) {
  constructor(private readonly userService: UserService, { secretOrKey }: { secretOrKey: string }) {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([(req) => req.cookies?.accessToken]),
      ignoreExpiration: false,
      secretOrKey,
    });
  }

  async validate(payload: JwtPayloadDto): Promise<CurrentUserDto> {
    if (!payload.exp) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Отсутствует срок действия токена',
      });
    }

    // TODO: Check with Redis instead
    const user = await this.userService.getByIdOrFail(payload.sub);

    return { id: user.id };
  }
}
