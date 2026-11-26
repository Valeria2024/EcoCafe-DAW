import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {
  LONGITUD_CONTRASENA_EMPLEADO,
  LONGITUD_ID_EMPLEADO,
  PATRON_CONTRASENA_EMPLEADO,
  PATRON_ID_EMPLEADO,
} from '../../validators/validadores';

@Component({
  selector: 'app-login-empleado',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login-empleado.html',
})
export class LoginEmpleado {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly largoId = LONGITUD_ID_EMPLEADO;
  readonly largoContrasena = LONGITUD_CONTRASENA_EMPLEADO;
  readonly mostrarContrasena = signal(false);

  readonly form = this.fb.group({
    idEmpleado: ['', [Validators.required, Validators.pattern(PATRON_ID_EMPLEADO)]],
    contrasena: ['', [Validators.required, Validators.pattern(PATRON_CONTRASENA_EMPLEADO)]],
  });

  get idEmpleado() {
    return this.form.controls.idEmpleado;
  }
  get contrasena() {
    return this.form.controls.contrasena;
  }

  /** El ID solo admite números y nunca más de 8 dígitos (también al pegar texto). */
  soloDigitos(evento: Event) {
    const campo = evento.target as HTMLInputElement;
    const limpio = campo.value.replace(/\D/g, '').slice(0, LONGITUD_ID_EMPLEADO);
    if (limpio !== campo.value) {
      campo.value = limpio;
      this.idEmpleado.setValue(limpio);
    }
  }

  alternarContrasena() {
    this.mostrarContrasena.update((v) => !v);
  }

  enviar() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { idEmpleado, contrasena } = this.form.getRawValue();
    this.auth.loginEmpleado(idEmpleado, contrasena);
    this.router.navigate(['/empleado']);
  }
}
