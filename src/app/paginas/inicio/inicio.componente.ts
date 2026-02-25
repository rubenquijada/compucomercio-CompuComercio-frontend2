import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponenteHero } from './ui/hero.componente';
import { BarraCategoriasComponente } from './ui/barra-categorias.componente';
import { BarraBusquedaComponente } from './ui/barra-busqueda.componente';
import { CuadriculaProductosComponente } from './ui/cuadricula-productos.componente';
import { ComponentePromociones } from './ui/promociones.componente';
import { PieConfianzaComponente } from './ui/pie-confianza.componente';

@Component({
  selector: 'app-pagina-inicio',
  standalone: true,
  imports: [
    CommonModule,
    ComponenteHero,
    BarraCategoriasComponente,
    BarraBusquedaComponente,
    CuadriculaProductosComponente,
    ComponentePromociones,
    PieConfianzaComponente
  ],
  template: `
    <div class="home-page">
      <app-hero></app-hero>
      <app-barra-categorias></app-barra-categorias>
      <app-barra-busqueda></app-barra-busqueda>
      <app-cuadricula-productos></app-cuadricula-productos>
      <app-promociones></app-promociones>
      <app-pie-confianza></app-pie-confianza>
    </div>
  `,
  styles: [`
    .home-page {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
  `]
})
export class PaginaInicio { }
