import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { StorageService } from '../services/storage.service';

export const authGuard: CanActivateFn = (route, state) => {
  const storageService = inject(StorageService);
  const router = inject(Router);

  const userName = storageService.getUserName();

  if (userName) {
    return true;
  } else {
    router.navigate(['/welcome']);
    return false;
  }
};

export const welcomeGuard: CanActivateFn = (route, state) => {
  const storageService = inject(StorageService);
  const router = inject(Router);

  const userName = storageService.getUserName();

  if (userName) {
    router.navigate(['/thoughts']);
    return false;
  } else {
    return true;
  }
};
