import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginRequestDto, RegisterDto, UserControllerService } from '../../openapi-client';
import { Router, RouterLink } from '@angular/router';
import { isNotFound } from '@angular/core/primitives/di';
import { AuthService } from '../../services/authentication/AuthService';
import { RoleService } from '../../services/authentication/RoleService';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForum;
  toastr = inject(ToastrService);

  NotFound = false;

  constructor(
    private fb: FormBuilder,
    private userControllerService: UserControllerService,
    private router: Router,
    private authService: AuthService,
    private roleService: RoleService,
    private toaster: ToastrService,
  ) {
    this.loginForum = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
    this.roleService = roleService;
  }

  submit() {
    if (this.loginForum.invalid) {
      this.loginForum.markAllAsTouched();
      return;
    }

    const dto: LoginRequestDto = {
      email: this.loginForum.value.email!,
      password: this.loginForum.value.password!,
    };

    this.userControllerService.login(dto).subscribe({
      next: (response) => {
        const token: string | undefined = response.token;

        if (token != null) {
          localStorage.setItem('AUTH_TOKEN', token);
          this.authService.loggedIn.set(true);
          this.roleService.checkRole();
          this.toaster.success('Du hast dich Eingeloggt', 'Erfolg');
          this.router.navigate(['/products']);
        }
      },
      error: (error) => {
        this.NotFound = true;
      },
    });
  }

  protected readonly isNotFound = isNotFound;
}
