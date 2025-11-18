import { ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { CurrentHotelDto } from 'modules/auth/dto/current-hotel.dto';
import { CacheService } from 'modules/_shared/cache/cache.service';
import { DomoError, ResponseCodeEnum } from '../common/exception';
import { isValidTimeZone } from '@/src/common/helpers/date';

/**
 * Guard "HotelGuard" is used to check if "x-hotel-id" header is present and hotel is valid.
 *
 *!!NOTE: It must be used in the controller AFTER "HotelGuard".
 *
 */
@Injectable()
export class HotelGuard {
  constructor(private readonly cacheService: CacheService) {}

  // eslint-disable-next-line complexity
  async canActivate(
    context: ExecutionContext,
  ): Promise<Promise<boolean> | Observable<boolean> | boolean> {
    const req = context.switchToHttp().getRequest();
    const hotelId = req.headers['x-hotel-id'];

    if (!hotelId) {
      throw new DomoError(ResponseCodeEnum.HEADER_ERROR_WITH_CONTEXT, {
        headerName: "'x-hotel-id'",
      });
    }

    // TODO: check via Redis, to make faster
    const hotel = await this.cacheService.get(`hotels:${hotelId}`).then((cache) => {
      if (!cache) {
        throw new DomoError(ResponseCodeEnum.ACCESS_DENIED, { message: 'Отель не найден' });
      }

      return JSON.parse(cache);
    });

    if (!hotel.timezone || !isValidTimeZone(hotel.timezone)) {
      throw new DomoError(ResponseCodeEnum.HOTEL_TIMEZONE_INVALID);
    }

    req.hotel = {
      id: hotel.id,
      timezone: hotel.timezone,
      createdById: hotel.createdById,
    } as CurrentHotelDto;

    return true;
  }
}
