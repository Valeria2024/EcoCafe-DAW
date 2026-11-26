import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import {
  PATRON_CORREO,
  PATRON_NOMBRE,
  reglasContrasena,
  validarContrasena,
} from '../../validators/validadores';

@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
})
export class Registro {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly mostrarContrasena = signal(false);

  readonly form = this.fb.group({
    nombre: ['', [Validators.required, Validators.pattern(PATRON_NOMBRE)]],
    apellidos: ['', [Validators.required, Validators.pattern(PATRON_NOMBRE)]],
    correo: ['', [Validators.required, Validators.pattern(PATRON_CORREO)]],
    contrasena: ['', [Validators.required, validarContrasena]],
  });

  // Reglas de la contraseña en vivo (se marcan en verde mientras se escribe).
  private readonly valorContrasena = toSignal(this.form.controls.contrasena.valueChanges, {
    initialValue: '',
  });
  readonly reglas = computed(() => {
    const r = reglasContrasena(this.valorContrasena());
    return [
      { texto: 'Más de 6 caracteres (mínimo 7).', cumple: r.longitud },
      { texto: 'Al menos una letra mayúscula (A-Z).', cumple: r.mayuscula },
      { texto: 'Al menos una letra minúscula (a-z).', cumple: r.minuscula },
      { texto: 'Al menos un número (0-9).', cumple: r.numero },
      { texto: 'Solo letras y números: sin espacios ni caracteres especiales.', cumple: r.caracteres },
    ];
  });

  get nombre() {
    return this.form.controls.nombre;
  }
  get apellidos() {
    return this.form.controls.apellidos;
  }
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
    const datos = this.form.getRawValue();
    this.auth.registrarCliente({
      nombre: datos.nombre.trim(),
      apellidos: datos.apellidos.trim(),
      correo: datos.correo.trim(),
      contrasena: datos.contrasena,
    });
    this.router.navigate(['/login'], { queryParams: { registro: 'ok' } });
  }
}
