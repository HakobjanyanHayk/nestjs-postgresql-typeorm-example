export enum Strategies {
  SUPER_ADMIN_STRATEGY = 'SUPER_ADMIN_STRATEGY',
  USER_STRATEGY = 'USER_STRATEGY',
}

export * from './super-admin-auth/super-admin-auth.strategy';
export * from './user-ms-auth/user-auth.strategy';
