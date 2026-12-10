import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

/** Route chỉ dành cho người có role yêu cầu; chưa đăng nhập thì chuyển sang Keycloak. */
export const roleGuard = (...roles: string[]): CanActivateFn => () => {
  const auth = inject(AuthService);
  if (!auth.loggedIn) {
    auth.login();
    return false;
  }
  return roles.some((r) => auth.hasRole(r));
};