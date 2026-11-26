import { Component, inject } from '@angular/core';
import {
  AdminDatosService,
  ESTADOS_PEDIDO,
  EstadoPedido,
  Pedido,
} from '../../services/admin-datos.service';

@Component({
  selector: 'app-admin-pedidos',
  templateUrl: './admin-pedidos.html',
})
export class AdminPedidos {
  protected readonly datos = inject(AdminDatosService);
  protected readonly estados = ESTADOS_PEDIDO;

  clase(estado: EstadoPedido): string {
    switch (estado) {
      case 'Pendiente':
        return 'badge badge-pendiente';
      case 'En preparación':
        return 'badge badge-preparacion';
      case 'Listo':
        return 'badge badge-listo';
      default:
        return 'badge badge-entregado';
    }
  }

  cambiarEstado(pedido: Pedido, evento: Event) {
    const estado = (evento.target as HTMLSelectElement).value as EstadoPedido;
    this.datos.cambiarEstadoPedido(pedido.id, estado);
  }
}
