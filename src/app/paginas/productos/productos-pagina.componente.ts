import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { EncabezadoCategoriaComponente } from './ui/encabezado-categoria.componente';
import { BarraLateralFiltrosComponente } from './ui/barra-lateral-filtros.componente';
import { ListaProductosComponente } from './ui/lista-productos.componente';
import { ComponentePromociones } from '../inicio/ui/promociones.componente';

/**
 * Página que muestra el listado de productos de una categoría específica.
 */
@Component({
  selector: 'app-pagina-productos',
  standalone: true,
  imports: [
    CommonModule,
    EncabezadoCategoriaComponente,
    BarraLateralFiltrosComponente,
    ListaProductosComponente,
    ComponentePromociones
  ],
  template: `
    <div class="products-page">
      <app-encabezado-categoria [nombreCategoria]="nombreCategoria"></app-encabezado-categoria>
      
      <div class="main-content">
        <app-barra-lateral-filtros></app-barra-lateral-filtros>
        <div class="results-area">
          <app-lista-productos></app-lista-productos>
        </div>
      </div>
      
      <app-promociones></app-promociones>
    </div>
  `,
  styles: [`
    .products-page {
      display: flex;
      flex-direction: column;
    }
    .main-content {
      display: flex;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }
    .results-area {
      flex: 1;
    }
  `]
})
export class PaginaProductos implements OnInit {
  nombreCategoria: string = 'Categoría';

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.nombreCategoria = params['id'] || 'Categoría';
    });
  }
}
