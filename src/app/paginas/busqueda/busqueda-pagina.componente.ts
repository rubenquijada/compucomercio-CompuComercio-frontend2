import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EncabezadoBusquedaComponente } from './ui/encabezado-busqueda.componente';
import { ChipsBusquedaComponente } from './ui/chips-busqueda.componente';
import { BarraLateralDestacadosComponente } from './ui/barra-lateral-destacados.componente';
import { ListaResultadosBusquedaComponente } from './ui/lista-resultados-busqueda.componente';
import { SugerenciasBusquedaComponente } from './ui/sugerencias-busqueda.componente';

/**
 * Página que muestra los resultados de búsqueda.
 */
@Component({
  selector: 'app-pagina-busqueda',
  standalone: true,
  imports: [
    CommonModule,
    EncabezadoBusquedaComponente,
    ChipsBusquedaComponente,
    BarraLateralDestacadosComponente,
    ListaResultadosBusquedaComponente,
    SugerenciasBusquedaComponente
  ],
  template: `
    <div class="search-page">
      <app-encabezado-busqueda></app-encabezado-busqueda>
      
      <div class="search-content">
        <div class="container main-layout">
          <app-barra-lateral-destacados></app-barra-lateral-destacados>
          
          <div class="results-column">
            <app-chips-busqueda></app-chips-busqueda>
            <app-lista-resultados-busqueda></app-lista-resultados-busqueda>
          </div>
        </div>
        
        <div class="container">
          <app-sugerencias-busqueda></app-sugerencias-busqueda>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .search-page {
      min-height: 100vh;
      background: var(--background);
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .main-layout {
      display: flex;
      gap: 2rem;
      padding-top: 2rem;
    }
    .results-column {
      flex: 1;
    }
    .search-content {
      padding-bottom: 4rem;
    }
  `]
})
export class PaginaBusqueda { }
