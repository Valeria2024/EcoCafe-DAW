import { Routes } from '@angular/router';
import { soloInvitado, soloRol } from './guards/auth.guard';
import { Seleccion } from './pages/seleccion/seleccion';
import { LoginCliente } from './pages/login-cliente/login-cliente';
import { Registro } from './pages/registro/registro';
import { MenuCliente } from './pages/menu-cliente/menu-cliente';
import { LoginEmpleado } from './pages/login-empleado/login-empleado';
import { PanelBarista } from './pages/panel-barista/panel-barista';
import { LoginAdmin } from './pages/login-admin/login-admin';
import { AdminPanel } from './pages/admin/admin-panel';
import { AdminUsuarios } from './pages/admin/admin-usuarios';
import { AdminEmpleados } from './pages/admin/admin-empleados';
import { AdminPedidos } from './pages/admin/admin-pedidos';

export const routes: Routes = [
  { path: '', component: Seleccion, canActivate: [soloInvitado] },

  // Cliente
  { path: 'login', component: LoginCliente, canActivate: [soloInvitado] },
  { path: 'registro', component: Registro, canActivate: [soloInvitado] },
  { path: 'cliente', component: MenuCliente, canActivate: [soloRol('cliente')] },

  // Empleado
  { path: 'login-empleado', component: LoginEmpleado, canActivate: [soloInvitado] },
  { path: 'empleado', component: PanelBarista, canActivate: [soloRol('empleado')] },

  // Administrador
  { path: 'login-admin', component: LoginAdmin, canActivate: [soloInvitado] },
  {
    path: 'admin',
    component: AdminPanel,
    canActivate: [soloRol('admin')],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'usuarios' },
      { path: 'usuarios', component: AdminUsuarios },
      { path: 'empleados', component: AdminEmpleados },
      { path: 'pedidos', component: AdminPedidos },
    ],
  },

  { path: '**', redirectTo: '' },
];
