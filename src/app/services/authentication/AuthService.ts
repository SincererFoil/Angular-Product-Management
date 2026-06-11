import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { RoleService } from './RoleService';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  toastr = inject(ToastrService);

  constructor(
    private router: Router,
    private roleService: RoleService,
  ) {
    this.router = router;
    this.roleService = roleService;
  }

  loggedIn = signal(localStorage.getItem('AUTH_TOKEN') !== null);

  logout() {
    localStorage.removeItem('AUTH_TOKEN');
    this.loggedIn.set(false);
    this.router.navigate(['/products']);
    this.toastr.info("Du hast dich Abgemeldet", "Info")
    this.roleService.isAdmin.set(false)
  }
}
