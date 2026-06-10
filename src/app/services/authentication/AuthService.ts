import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private router: Router) {
   this.router = router

  }

  loggedIn = signal(localStorage.getItem('AUTH_TOKEN') !== null);

  logout() {
    localStorage.removeItem('AUTH_TOKEN');
    this.loggedIn.set(false);
    this.router.navigate(['/products']);
  }
}
