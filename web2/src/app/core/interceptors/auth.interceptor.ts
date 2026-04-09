import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthFacade } from '../state/auth.facade';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthFacade).getToken();
  if (!token) return next(req);
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
