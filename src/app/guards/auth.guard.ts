import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, Rol } from '../services/auth.service';

/** Ruta de inicio de cada rol una vez que ya inició sesión. */
const INICIO_POR_ROL: Record<Rol, string> = {
  cliente: '/cliente',
  empleado: '/empleado',
  admin: '/admin',
};

/** Solo deja pasar si hay sesión con el rol indicado; si no, regresa al inicio. */
export const soloRol = (rol: Rol): CanActivateFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.rol() === rol ? true : router.createUrlTree(['/']);
};

/** Para las pantallas de acceso: si ya hay sesión, manda a la vista del rol. */
export const soloInvitado: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const rol = auth.rol();
  return rol ? router.createUrlTree([INICIO_POR_ROL[rol]]) : true;
};
