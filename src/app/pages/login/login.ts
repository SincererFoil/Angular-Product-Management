import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LoginRequestDto, RegisterDto, UserControllerService } from '../../openapi-client';
import { Router, RouterLink } from '@angular/router';
import { isNotFound } from '@angular/core/primitives/di';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForum;

  NotFound = false;

  constructor(
    private fb: FormBuilder,
    private userControllerService: UserControllerService,
    private router: Router,
  ) {
    this.loginForum = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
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
