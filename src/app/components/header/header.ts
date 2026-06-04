import { Component } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-header',
  imports: [MatToolbar, RouterLink, MatButton, MatMenuTrigger, MatMenu, MatMenuItem],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {}
