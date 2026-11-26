import { Component, computed, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { AuthService, Rol } from './services/auth.service';

const TITULOS: Record<Rol, string> = {
  cliente: 'Portal de Cliente',
  empleado: 'Panel de Empleado',
  admin: 'Panel de Administración',
};

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class App {
  protected readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly titulo = computed(() => {
    const rol = this.auth.rol();
    return rol ? TITULOS[rol] : '';
  });

  cerrarSesion() {
    this.auth.cerrarSesion();
    this.router.navigate(['/']);
  }
}
