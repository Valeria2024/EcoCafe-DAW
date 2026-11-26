import { Component } from '@angular/core';

interface Producto {
  nombre: string;
  precio: number;
}

@Component({
  selector: 'app-menu-cliente',
  templateUrl: './menu-cliente.html',
})
export class MenuCliente {
  productos: Producto[] = [
    { nombre: 'Café Americano', precio: 45 },
    { nombre: 'Latte Menta', precio: 60 },
  ];

  ordenar(prod: Producto) {
    alert(`Pedido de ${prod.nombre} realizado con éxito.`);
  }
}
