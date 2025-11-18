import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { DomoError, ResponseCodeEnum } from '@/src/common/exception';

/**
 * Decorator "HotelId" returns the timezone of the hotel.
 *
 *!!NOTE: It must be used in the controller method with "HotelGuard", "HotelClientGuard" or "CustomerInHotelGuard".
 *
 */
export const HotelId = createParamDecorator((_: unknown, context: ExecutionContext): string => {
  const req = context.switchToHttp().getRequest();
  const hotelId: string = req.hotel?.id;

  if (!hotelId) {
    throw new DomoError(ResponseCodeEnum.HEADER_ERROR_WITH_CONTEXT, {
      headerName: "'x-hotel-id'",
    });
  }

  return hotelId;
});
