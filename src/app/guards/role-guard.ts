import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const roleGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const user = auth.getUser();
  if (user?.role === 'admin') {
    return true;
  }
  router.navigate(['/unauthorized']);
  return false;
  
};