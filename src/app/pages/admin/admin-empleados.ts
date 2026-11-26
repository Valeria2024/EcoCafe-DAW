import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminDatosService, Empleado } from '../../services/admin-datos.service';
import {
  LONGITUD_CONTRASENA_EMPLEADO,
  LONGITUD_ID_EMPLEADO,
  PATRON_CONTRASENA_EMPLEADO,
  PATRON_ID_EMPLEADO,
  PATRON_NOMBRE,
} from '../../validators/validadores';

@Component({
  selector: 'app-admin-empleados',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-empleados.html',
})
export class AdminEmpleados {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly datos = inject(AdminDatosService);

  readonly largoId = LONGITUD_ID_EMPLEADO;
  readonly largoContrasena = LONGITUD_CONTRASENA_EMPLEADO;
  readonly mostrarContrasena = signal(false);
  readonly mensajeExito = signal('');

  readonly form = this.fb.group({
    nombre: ['', [Validators.required, Validators.pattern(PATRON_NOMBRE)]],
    apellidos: ['', [Validators.required, Validators.pattern(PATRON_NOMBRE)]],
    idEmpleado: ['', [Validators.required, Validators.pattern(PATRON_ID_EMPLEADO)]],
    contrasena: ['', [Validators.required, Validators.pattern(PATRON_CONTRASENA_EMPLEADO)]],
  });

  get nombre() {
    return this.form.controls.nombre;
  }
  get apellidos() {
    return this.form.controls.apellidos;
  }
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

  agregar() {
    this.mensajeExito.set('');
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const valores = this.form.getRawValue();
    if (this.datos.existeEmpleado(valores.idEmpleado)) {
      this.idEmpleado.setErrors({ duplicado: true });
      this.idEmpleado.markAsTouched();
      return;
    }
    this.datos.agregarEmpleado(
      {
        idEmpleado: valores.idEmpleado,
        nombre: valores.nombre.trim(),
        apellidos: valores.apellidos.trim(),
      },
      valores.contrasena,
    );
    this.mensajeExito.set(`Empleado con ID ${valores.idEmpleado} agregado.`);
    this.form.reset();
  }

  eliminar(empleado: Empleado) {
    if (confirm(`¿Eliminar a ${empleado.nombre} ${empleado.apellidos}?`)) {
      this.datos.eliminarEmpleado(empleado.idEmpleado);
    }
  }
}
