import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private loggedIn = false;
  private admin = false;

  login(isAdmin: boolean = false) {
    this.loggedIn = true;
    this.admin = isAdmin;
  }
  logout() {
    this.loggedIn = false;
    this.admin = false;
  }
  isLoggedIn() {
    return this.loggedIn;
  }
  isAdmin() {
    return this.loggedIn && this.admin;
  }
}
