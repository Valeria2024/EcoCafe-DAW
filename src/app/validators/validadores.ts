import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Reglas de validación compartidas por los formularios de EcoCafé.

/** Correo con arroba, dominio y terminación (ej. nombre@correo.com). */
export const PATRON_CORREO =
  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

/** "Mayor a 6 caracteres" => mínimo 7. */
export const LONGITUD_MIN_CONTRASENA = 7;

/** Solo letras (sin acentos ni ñ) y números: sin espacios ni símbolos. */
export const PATRON_CONTRASENA = /^[A-Za-z0-9]+$/;
export const PATRON_MAYUSCULA = /[A-Z]/;
export const PATRON_MINUSCULA = /[a-z]/;
export const PATRON_NUMERO = /[0-9]/;

/** Nombres y apellidos: letras (con acentos y ñ), espacios y apóstrofes. */
export const PATRON_NOMBRE =
  /^(?=.*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ])[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' ]+$/;

/** ID de empleado: exactamente 8 dígitos (lo asigna el administrador). */
export const LONGITUD_ID_EMPLEADO = 8;
export const PATRON_ID_EMPLEADO = /^[0-9]{8}$/;

/** Contraseña de empleado: exactamente 8 caracteres, sin espacios (la asigna el administrador). */
export const LONGITUD_CONTRASENA_EMPLEADO = 8;
export const PATRON_CONTRASENA_EMPLEADO = /^\S{8}$/;

/** Estado de cada regla de la contraseña (se usa para validar y para el checklist). */
export function reglasContrasena(valor: string) {
  return {
    longitud: valor.length >= LONGITUD_MIN_CONTRASENA,
    mayuscula: PATRON_MAYUSCULA.test(valor),
    minuscula: PATRON_MINUSCULA.test(valor),
    numero: PATRON_NUMERO.test(valor),
    caracteres: valor.length > 0 && PATRON_CONTRASENA.test(valor),
  };
}

export function esContrasenaValida(valor: string): boolean {
  return Object.values(reglasContrasena(valor)).every(Boolean);
}

/**
 * Validador de contraseña. Si está vacía no marca error (para eso está
 * Validators.required); si incumple alguna regla devuelve { contrasenaInvalida: ... }.
 */
export const validarContrasena: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const valor: string = control.value ?? '';
  if (!valor) return null;
  return esContrasenaValida(valor) ? null : { contrasenaInvalida: reglasContrasena(valor) };
};
