import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h2>Login</h2>
    <button (click)="login(false)">Login Usuario</button>
    <button (click)="login(true)">Login Admin</button>
  `
})
export class LoginComponent {
  constructor(private auth: AuthService, private router: Router) {}
  login(isAdmin: boolean) {
    this.auth.login(isAdmin);
    this.router.navigate(['/']);
  }
}
