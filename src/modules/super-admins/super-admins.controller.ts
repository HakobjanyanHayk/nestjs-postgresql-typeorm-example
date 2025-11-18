import { Controller, Get, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ItemsWithTotalDto } from '@domo/common-lib';
import { SuperAdminAuthGuard } from 'modules/auth/super-admin-auth/super-admin-auth.guard';
import { UserQuery } from 'modules/user/dto/user-query.dto';
import { UserDto } from 'modules/user/dto/user.dto';
import { UserService } from 'modules/user/user.service';

export const SuperAdminControllerTag = 'Super Admin';

@Controller()
@ApiTags(SuperAdminControllerTag)
@UseGuards(SuperAdminAuthGuard)
export class SuperAdminController {
  constructor(private readonly userService: UserService) {}

  @Get('users')
  @ApiOperation({
    summary: 'Получение списка всех пользователей',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Получен список пользователей',
    type: [ItemsWithTotalDto<UserDto>],
  })
  async getAll(@Query() query: UserQuery): Promise<ItemsWithTotalDto<UserDto>> {
    return this.userService.getAll(query);
  }
}
