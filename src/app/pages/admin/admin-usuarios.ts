import { Component, inject } from '@angular/core';
import { AdminDatosService, UsuarioCliente } from '../../services/admin-datos.service';

@Component({
  selector: 'app-admin-usuarios',
  templateUrl: './admin-usuarios.html',
})
export class AdminUsuarios {
  protected readonly datos = inject(AdminDatosService);

  eliminar(usuario: UsuarioCliente) {
    if (confirm(`¿Eliminar a ${usuario.nombre} ${usuario.apellidos}?`)) {
      this.datos.eliminarUsuario(usuario.id);
    }
  }
}
