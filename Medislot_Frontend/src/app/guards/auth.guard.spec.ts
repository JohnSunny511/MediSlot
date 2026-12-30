import { TestBed } from '@angular/core/testing';

import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {

  const authService = inject(AuthService);
  const router = inject(Router);

  // Check whether user is logged in
  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  // Get logged-in user's role
  const userRole = authService.getRole();

  // Get required role from route configuration
  const requiredRole = route.data['role'];

  // Check role if the route has a role restriction
  if (requiredRole && userRole?.toLowerCase() !==
      String(requiredRole).toLowerCase()) {

    if (userRole?.toLowerCase() === 'patient') {
      router.navigate(['/patient/dashboard']);
    }
    else if (userRole?.toLowerCase() === 'doctor') {
      router.navigate(['/doctor/dashboard']);
    }
    else {
      authService.logout();
      router.navigate(['/login']);
    }

    return false;
  }

  return true;
};

