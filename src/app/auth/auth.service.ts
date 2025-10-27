import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(email: string) {
    localStorage.setItem('currentUser', email);
  }
  logout() {
    localStorage.removeItem('currentUser');
  }
  get currentUser(): string | null {
    return localStorage.getItem('currentUser');
  }
  isLogged(): boolean {
    return !!this.currentUser;
  }
}
