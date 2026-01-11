// src/app/login/login.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    console.log("Intento de login con:", this.email);

    // Validación básica
    if (!this.email || !this.password) {
      alert('Por favor ingresa tu correo y contraseña');
      return;
    }

    // Llamada al backend
    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: (res) => {
          console.log("Respuesta del backend:", res);

          if (res?.access_token) {
            this.authService.saveToken(res.access_token);
            this.router.navigate(['/marketplace']); // Redirección tras login exitoso
          } else {
            alert('Error inesperado en la respuesta del servidor');
          }
        },
        error: (err) => {
          console.error("ERROR EN LOGIN:", err);
          alert('Correo o contraseña incorrectos');
        }
      });
  }
}
