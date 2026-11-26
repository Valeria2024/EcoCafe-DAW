import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-admin',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-admin.html',
})
export class LoginAdmin {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly mostrarContrasena = signal(false);

  // El usuario y la contraseña se asigna en base de datos
 
  readonly form = this.fb.group({
    usuario: ['', [Validators.required, Validators.pattern(/\S/)]],
    contrasena: ['', [Validators.required]],
  });

  get usuario() {
    return this.form.controls.usuario;
  }
  get contrasena() {
    return this.form.controls.contrasena;
  }

  alternarContrasena() {
    this.mostrarContrasena.update((v) => !v);
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { usuario, contrasena } = this.form.getRawValue();
    this.auth.loginAdmin(usuario.trim(), contrasena);
    this.router.navigate(['/admin']);
  }
}
