import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { CurrentUserDto } from 'modules/auth/dto/current-user.dto';
import { CurrentHotelDto } from 'modules/auth/dto/current-hotel.dto';
import { IGNORE_AUTH_KEY } from './decorators/ignore-auth.decorator';
import { Strategies } from '../common-auth.strategies';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';

/**
 * Guard "AuthGuard" is used to check if the user is authenticated and if it's related to the current hotel.
 *
 *!!NOTE: It must be used in the controller AFTER "HotelGuard".
 *
 */

@Injectable()
export class AuthGuard extends PassportAuthGuard(Strategies.USER_STRATEGY) {
  constructor(private readonly reflector: Reflector) {
    super();
  }

  // eslint-disable-next-line complexity
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IGNORE_AUTH_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);

    if (isPublic) {
      // If the route is marked as public, allow access without invoking Passport
      return true;
    }

    // Invoke Passport's canActivate for non-public routes
    // UserAuthStrategy.validate is an async method, so that it returns a Promise<boolean>
    const isAuthenticated = await (super.canActivate(context) as Promise<boolean>);
    if (!isAuthenticated) {
      throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
        message: 'Ошибка токена',
      });
    }

    // JWT is valid, now perform additional checks
    const request = context.switchToHttp().getRequest();
    const user: CurrentUserDto = request.user; // If authentication is successful Passport.js sets "req.user" = {id: string}
    const hotel: CurrentHotelDto = request.hotel; // Set by "HotelGuard"

    // Case, where "AuthGuard" is used without "HotelGuard"
    if (!hotel?.id) {
      return true;
    }

    // Owner of the hotel always has access
    if (hotel.createdById === user.id) {
      return true;
    }

    throw new DomoError(ResponseCodeEnum.AUTHORIZATION_FAILED, {
      message: 'Доступ в систему отклонен',
    });
  }
}
