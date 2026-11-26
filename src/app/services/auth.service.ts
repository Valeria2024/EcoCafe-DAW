import { Injectable, computed, signal } from '@angular/core';

export type Rol = 'cliente' | 'empleado' | 'admin';

export interface DatosRegistro {
  nombre: string;
  apellidos: string;
  correo: string;
  contrasena: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly _rol = signal<Rol | null>(null);
  private readonly _usuario = signal('');

  readonly rol = this._rol.asReadonly();
  /** Texto que se muestra en la barra superior (correo, ID de empleado o usuario admin). */
  readonly usuario = this._usuario.asReadonly();
  readonly logueado = computed(() => this._rol() !== null);

  loginCliente(correo: string, _contrasena: string): void {
    // con el backend enviar correo y contraseña al servidor y validar 
    
    this._usuario.set(correo);
    this._rol.set('cliente');
  }

  registrarCliente(_datos: DatosRegistro): void {
    // con el backend enviar los datos al servidor para guardar el usuario

  }

  loginEmpleado(idEmpleado: string, _contrasena: string): void {
    // con el backend validar que el ID de empleado exista y que la contraseña sea la asignada
    
    this._usuario.set(`ID ${idEmpleado}`);
    this._rol.set('empleado');
  }

  loginAdmin(usuario: string, _contrasena: string): void {
    // con el backend validar usuario y contraseña asignada en base de datos
    this._usuario.set(usuario);
    this._rol.set('admin');
  }

  cerrarSesion(): void {
    this._usuario.set('');
    this._rol.set(null);
  }
}
