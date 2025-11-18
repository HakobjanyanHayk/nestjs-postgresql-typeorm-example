import { Controller, Get, HttpCode } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Healthcheck')
@Controller('healthcheck')
export class HealthController {
  @Get()
  @HttpCode(200)
  check(): object {
    return {};
  }
}
