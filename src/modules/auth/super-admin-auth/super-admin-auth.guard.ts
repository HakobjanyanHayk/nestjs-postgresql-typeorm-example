import { ExecutionContext, Injectable } from '@nestjs/common';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';
import { Observable } from 'rxjs';
import { Strategies } from '../common-auth.strategies';

@Injectable()
export class SuperAdminAuthGuard extends PassportAuthGuard(Strategies.SUPER_ADMIN_STRATEGY) {
  constructor() {
    super();
  }

  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    // Invoke Passport's canActivate for non-public routes
    return super.canActivate(context);
  }
}
