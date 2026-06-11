import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { RoleService } from '../services/authentication/RoleService';
import { Toast, ToastrService } from 'ngx-toastr';

export const authGuard: CanActivateFn = (route, state) => {

  const toastr = inject(ToastrService)
  const router = inject(Router);
  const roleService = inject(RoleService);
  if (roleService.checkRole()) {
    return true;
  }
  toastr.warning("Du hast keine Berechtigungen", "Warnung")
  router.navigateByUrl('/products');
  return false;

};
