import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="login">
      <h2>Connexion</h2>
      <form [formGroup]="f" (ngSubmit)="submit()">
        <input formControlName="email" placeholder="Email" type="email" />
        <div *ngIf="f.controls.email.invalid && f.controls.email.touched">Email invalide</div>
        <button [disabled]="f.invalid">Se connecter</button>
      </form>
    </div>
  `,
  styles: [`:host {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(145deg, #fffaf3, #fff5eb);
  font-family: "Inter", system-ui, sans-serif;
}

/* Carte de connexion */
.login {
  background: #fffdf8; /* crème */
  padding: 40px 32px;
  border-radius: 18px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  width: 100%;
  max-width: 380px;
  text-align: center;
  color: #333;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.login:hover {
  transform: translateY(-3px);
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.07);
}

/* Titre */
h2 {
  margin-bottom: 22px;
  font-size: 1.8rem;
  font-weight: 600;
  color: #e55b2a; /* orange profond */
}

/* Formulaire */
form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* Champ email */
input {
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  font-size: 0.95rem;
  outline: none;
  background: #fff;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

input:focus {
  border-color: #ff7a42;
  box-shadow: 0 0 0 3px rgba(255, 122, 66, 0.12);
}

/* Message d’erreur */
div.ng-invalid.ng-touched {
  font-size: 0.85rem;
  color: #c93a2d;
}

/* Bouton */
button {
  margin-top: 6px;
  padding: 12px;
  border: none;
  border-radius: 10px;
  font-weight: 600;
  font-size: 1rem;
  background: linear-gradient(180deg, #ff7a42, #e55b2a);
  color: #fff;
  cursor: pointer;
  box-shadow: 0 8px 18px rgba(229, 91, 42, 0.15);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(229, 91, 42, 0.18);
}

/* Bouton désactivé */
button:disabled {
  background: #f0e4dc;
  color: #888;
  cursor: not-allowed;
  box-shadow: none;
}

/* Adaptation mobile */
@media (max-width: 480px) {
  .login {
    padding: 30px 20px;
    margin: 0 12px;
  }

  h2 {
    font-size: 1.5rem;
  }
}

  `]
})
export class LoginComponent implements OnInit {
  f: any;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.f = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  submit() {
    if (this.f.valid) {
      this.auth.login(this.f.value.email!);
      this.router.navigateByUrl('/tasks');
    }
  }
}
