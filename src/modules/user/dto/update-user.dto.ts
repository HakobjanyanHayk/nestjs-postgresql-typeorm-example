import { IsNotEmpty, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateUserDto {
  @IsUUID(4)
  @IsNotEmpty()
  @ApiProperty({ type: 'string', format: 'uuid', required: true })
  currentHotelId!: string;
}
