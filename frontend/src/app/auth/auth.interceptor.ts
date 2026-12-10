import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

/** Gắn "Authorization: Bearer <token>" vào mọi request tới /api khi đã đăng nhập. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  if (req.url.startsWith('/api') && auth.loggedIn) {
    req = req.clone({ setHeaders: { Authorization: `Bearer ${auth.accessToken}` } });
  }
  return next(req);
};