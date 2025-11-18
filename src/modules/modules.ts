import { AuthUserModule } from 'modules/auth/user-ms-auth/user-auth.module';
import { CacheModule } from 'modules/_shared/cache/cache.module';
import { UserModule } from 'modules/user/user.module';
import { FromniModule } from 'modules/fromni/fromni.module';
import { HotelModule } from 'modules/hotel/hotel.module';
import { HotelAdditionalLocationModule } from 'modules/hotel-additional-location/hotel-additional-location.module';
import { HotelAnalyticsModule } from 'modules/hotel-analytics/hotel-analytics.module';
import { HotelClosedRoomModule } from 'modules/hotel-closed-rooms/hotel-closed-room.module';
import { HotelFromniModule } from 'modules/hotel-fromni/hotel-fromni.module';
import { HotelOstrovokIntegrationModule } from 'modules/hotel-ostrovok-integration/hotel-ostrovok-integration.module';
import { HotelOtaBookingModule } from 'modules/hotel-ota-booking/hotel-ota-booking.module';
import { HotelOtaIntegrationModule } from 'modules/hotel-ota-integration/hotel-ota-integration.module';
import { HotelRateModule } from 'modules/hotel-rate/hotel-rate.module';
import { HotelRatePriceMapDayModule } from 'modules/hotel-rate-price-map-day/hotel-rate-price-map-day.module';
import { HotelReservationModule } from 'modules/hotel-reservation/hotel-reservation.module';
import { HotelRoleModule } from 'modules/hotel-role/hotel-role.module';
import { HotelServiceModule } from 'modules/hotel-service/hotel-service.module';
import { PermissionsModule } from 'modules/permissions/permissions.module';
import { RabbitmqModule } from 'modules/rabbitmq/rabbitmq.module';
import { ReportsModule } from 'modules/reports/reports.module';
import { RoomModule } from 'modules/room/room.module';
import { RoomCategoryModule } from 'modules/room-category/room-category.module';
import { SbisIntegrationModule } from 'modules/sbis-integration/sbis-integration.module';
import { FileModule } from 'modules/file/file.module';
import { HotelRateCateringServiceModule } from 'modules/hotel-rate-catering-service/hotel-rate-catering-service.module';
import { HotelRateInheritanceModule } from 'modules/hotel-rate-inheritance/hotel-rate-inheritance.module';
import { HotelRatePriceMapModule } from 'modules/hotel-rate-price-map/hotel-rate-price-map.module';
import { HotelRateServiceModule } from 'modules/hotel-rate-service/hotel-rate-service.module';
import { HotelRateManagementModule } from 'modules/hotel-rate-management/hotel-rate-management.module';
import { HotelProcessReservationModule } from 'modules/hotel-process-reservation/hotel-process-reservation.module';
import { HotelClosedRoomManagementModule } from 'modules/hotel-closed-room-management/hotel-closed-room-management.module';
import { HotelOtaIntegrationManagementModule } from 'modules/hotel-ota-integration-management/hotel-ota-integration-management.module';
import { HotelRegularProcessModule } from 'modules/hotel-process-regular/hotel-regular-process.module';
import { RoomCategoriesAvailabilityModule } from 'modules/room-categories-availability/room-categories-availability.module';
import { ClientModule } from 'modules/clients/clients.module';
import { HotelReservationGuestModule } from 'modules/hotel-reservation-guests/hotel-reservation-guests.module';
import { ReservationPublicModule } from 'modules/reservation-public/reservation-public.module';
import { HotelClientModule } from 'modules/hotel-clients/hotel-clients.module';
import { HotelLegalEntityModule } from 'modules/hotel-legal-entity/hotel-legal-entity.module';
import { HotelProcessManagementModule } from 'modules/hotel-process-management/hotel-process-management.module';
import { HotelAnalyticsTemplateModule } from 'modules/hotel-analytics-template/hotel-analytics-template.module';
import { LegalEntityModule } from 'modules/legal-entity/legal-entity.module';
import { BankPaymentModule } from 'modules/bank-payment/bank-payment.module';

export const UserModules = [
  // External Modules | Libs
  CacheModule,
  FromniModule,
  RabbitmqModule,
  FileModule,

  // Only listening to events
  RoomCategoriesAvailabilityModule,

  // Regular Modules
  UserModule, //TODO: Refactor
  AuthUserModule, //TODO: Refactor
  HotelModule, //TODO: Refactor
  HotelAdditionalLocationModule, // TODO: Refactor
  HotelClosedRoomModule,
  HotelOstrovokIntegrationModule,
  HotelOtaBookingModule, // TODO: Refactor
  HotelOtaIntegrationModule,
  HotelRatePriceMapDayModule,
  HotelRoleModule,
  HotelServiceModule,
  PermissionsModule,
  RoomModule,
  HotelRateModule, // TODO: Refactor
  HotelRateCateringServiceModule,
  HotelRateInheritanceModule,
  HotelRatePriceMapModule,
  HotelRateServiceModule,
  HotelProcessReservationModule,
  HotelRegularProcessModule,
  HotelProcessManagementModule,
  HotelLegalEntityModule,
  ReservationPublicModule,
  ClientModule,
  HotelReservationGuestModule,
  HotelClientModule,
  LegalEntityModule,
  BankPaymentModule,

  // Mixed Module
  RoomCategoryModule, // TODO: Refactor
  HotelAnalyticsModule,
  HotelAnalyticsTemplateModule,
  HotelOtaIntegrationManagementModule,
  HotelClosedRoomManagementModule,
  HotelFromniModule, // TODO: Refactor
  HotelReservationModule, // TODO: Refactor
  ReportsModule,
  HotelRateManagementModule,
  SbisIntegrationModule,
];
