import { IsEmail, IsNotEmpty } from 'class-validator';
import { IsPassword } from '@/src/common/decorators/is-password.decorator';

export class RegisterDto {
  @IsNotEmpty()
  @IsEmail()
  email!: string;

  @IsPassword()
  password!: string;
}
