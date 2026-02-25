import { Component, inject } from '@angular/core';
import { RouterOutlet, Router, RouterLink, ChildrenOutletContexts } from '@angular/router';
import { ComponenteVistaRapida } from '../compartido/ui/vista-rapida.componente';
import { ServicioVistaRapida } from '../nucleo/servicios/vista-rapida.servicio';
import { ServicioCarrito } from '../nucleo/servicios/carrito.servicio';
import { animacionRuta } from '../compartido/animaciones';

@Component({
  selector: 'app-principal',
  standalone: true,
  imports: [RouterOutlet, ComponenteVistaRapida, RouterLink],
  templateUrl: './principal.html',
  styleUrls: ['./principal.css'],
  animations: [animacionRuta]
})
export class ComponentePrincipal {
  svRapida = inject(ServicioVistaRapida);
  sCarrito = inject(ServicioCarrito);
  private contextos = inject(ChildrenOutletContexts);

  constructor(private router: Router) { }

  prepararRuta() {
    return this.contextos.getContext('primary')?.route?.snapshot?.data?.['animacion'];
  }

  alBuscar() {
    this.router.navigate(['/busqueda']);
  }
}
