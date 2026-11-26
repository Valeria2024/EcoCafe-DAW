import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PATRON_CORREO, validarContrasena } from '../../validators/validadores';

@Component({
  selector: 'app-login-cliente',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-cliente.html',
})
export class LoginCliente {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  /** Se muestra un aviso verde cuando el usuario viene de crear su cuenta. */
  readonly registroExitoso = this.route.snapshot.queryParamMap.get('registro') === 'ok';
  readonly mostrarContrasena = signal(false);

  readonly form = this.fb.group({
    correo: ['', [Validators.required, Validators.pattern(PATRON_CORREO)]],
    contrasena: ['', [Validators.required, validarContrasena]],
  });

  get correo() {
    return this.form.controls.correo;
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
    const { correo, contrasena } = this.form.getRawValue();
    this.auth.loginCliente(correo.trim(), contrasena);
    this.router.navigate(['/cliente']);
  }
}
