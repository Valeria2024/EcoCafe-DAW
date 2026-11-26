import { Injectable, signal } from '@angular/core';

export interface UsuarioCliente {
  id: number;
  nombre: string;
  apellidos: string;
  correo: string;
}

export interface Empleado {
  idEmpleado: string;
  nombre: string;
  apellidos: string;
}

export const ESTADOS_PEDIDO = ['Pendiente', 'En preparación', 'Listo', 'Entregado'] as const;
export type EstadoPedido = (typeof ESTADOS_PEDIDO)[number];

export interface Pedido {
  id: number;
  cliente: string;
  producto: string;
  total: number;
  estado: EstadoPedido;
}

/**
 * Datos del panel de administración.
 *
 * Por ahora son DATOS DE EJEMPLO guardados en memoria (se pierden al recargar
 * la página). Cuando exista la base de datos, cada método de aquí hará la
 * petición correspondiente al backend.
 */
@Injectable({ providedIn: 'root' })
export class AdminDatosService {
  readonly usuarios = signal<UsuarioCliente[]>([
    { id: 1, nombre: 'Ana', apellidos: 'López Ruiz', correo: 'ana.lopez@correo.com' },
    { id: 2, nombre: 'Carlos', apellidos: 'Mendoza Díaz', correo: 'carlos.mendoza@correo.com' },
  
  ]);

  readonly empleados = signal<Empleado[]>([
    { idEmpleado: '10000001', nombre: 'María', apellidos: 'García Torres' },
    { idEmpleado: '10000002', nombre: 'Jorge', apellidos: 'Ramírez Cruz' },
  ]);

  readonly pedidos = signal<Pedido[]>([
    { id: 101, cliente: 'Ana López Ruiz', producto: 'Café Americano', total: 45, estado: 'Pendiente' },
    { id: 102, cliente: 'Carlos Mendoza Díaz', producto: 'Latte Menta', total: 60, estado: 'En preparación' },
    
  ]);

  eliminarUsuario(id: number): void {
    // TODO (backend): borrar el usuario en la base de datos.
    this.usuarios.update((lista) => lista.filter((u) => u.id !== id));
  }

  existeEmpleado(idEmpleado: string): boolean {
    return this.empleados().some((e) => e.idEmpleado === idEmpleado);
  }

  agregarEmpleado(empleado: Empleado, _contrasena: string): void {
    // TODO (backend): guardar el empleado con su ID y su contraseña (la
    // contraseña debe guardarse encriptada, nunca en texto plano).
    this.empleados.update((lista) => [...lista, empleado]);
  }

  eliminarEmpleado(idEmpleado: string): void {
    // TODO (backend): borrar el empleado en la base de datos.
    this.empleados.update((lista) => lista.filter((e) => e.idEmpleado !== idEmpleado));
  }

  cambiarEstadoPedido(id: number, estado: EstadoPedido): void {
    // TODO (backend): actualizar el estado del pedido en la base de datos.
    this.pedidos.update((lista) => lista.map((p) => (p.id === id ? { ...p, estado } : p)));
  }
}
