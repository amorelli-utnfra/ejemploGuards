
import { Component } from '@angular/core';
import { CommonModule, NgIf } from '@angular/common';
import { AuthService } from './services/auth.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, NgIf, RouterLink],
  template: `
    <nav>
      <a routerLink="/">Home</a> |
      <a routerLink="/profile">Perfil</a> |
      <a routerLink="/form">Formulario</a> |
      <a routerLink="/admin">Admin</a> |
      <a routerLink="/login" *ngIf="!auth.isLoggedIn()">Login</a>
      <button *ngIf="auth.isLoggedIn()" (click)="logout()">Logout</button>
    </nav>
    <hr />
  `
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
  logout() {
    this.auth.logout();
  }
}
