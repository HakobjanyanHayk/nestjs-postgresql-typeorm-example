import { DynamicModule, Global, Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserModule } from 'modules/user/user.module';
import { UserService } from 'modules/user/user.service';
import { SuperAdminService } from 'modules/super-admins/super-admins.service';
import { SuperAdminModule } from 'modules/super-admins/super-admins.module';
import { UserAuthStrategy } from './user-ms-auth';
import { AuthGuard } from 'modules/auth/user-ms-auth';
import { SuperAdminAuthStrategy } from './super-admin-auth/super-admin-auth.strategy';
import { SuperAdminAuthModule } from './super-admin-auth/super-admin-auth.module';

@Global()
@Module({})
export class AuthModule {
  static forRoot<Env extends { JWT_SECRET: string }>(): DynamicModule {
    return {
      module: AuthModule,
      imports: [
        UserModule,
        SuperAdminModule,
        SuperAdminAuthModule,
        PassportModule.register({ defaultStrategy: 'jwt' }),
        JwtModule.registerAsync({
          useFactory: (configService: ConfigService) => ({
            secret: configService.get('JWT_SECRET'),
          }),
          inject: [ConfigService],
        }),
      ],
      providers: [
        {
          provide: UserAuthStrategy,
          useFactory: async (userService: UserService, configService: ConfigService<Env, true>) =>
            new UserAuthStrategy(userService, { secretOrKey: configService.get('JWT_SECRET') }),
          inject: [UserService, ConfigService],
        },
        {
          provide: SuperAdminAuthStrategy,
          useFactory: async (
            superAdminService: SuperAdminService,
            configService: ConfigService<Env, true>,
          ) =>
            new SuperAdminAuthStrategy(superAdminService, {
              secretOrKey: configService.get('JWT_SECRET'),
            }),
          inject: [SuperAdminService, ConfigService],
        },
        AuthGuard,
        JwtService,
      ],
      exports: [UserAuthStrategy, AuthGuard, JwtService, JwtModule],
    };
  }
}
