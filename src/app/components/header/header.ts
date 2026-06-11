import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { Router, RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { Injectable, signal } from '@angular/core';
import { AuthService} from '../../services/authentication/AuthService';
import { RoleService } from '../../services/authentication/RoleService';


@Component({
  selector: 'app-header',
  imports: [MatToolbar, RouterLink, MatButton, MatMenuTrigger, MatMenu, MatMenuItem],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
@Injectable({
  providedIn: 'root',
})
export class Header {
  constructor(protected authService: AuthService, protected roleService: RoleService) {
    this.authService = authService;
    this.roleService = roleService;
  }

}
