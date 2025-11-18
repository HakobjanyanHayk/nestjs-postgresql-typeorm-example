import { Exclude, Expose } from 'class-transformer';

@Exclude()
export class JwtPayloadDto {
  @Expose()
  email!: string;

  @Expose()
  sub!: string;

  @Expose()
  exp!: number;
}
