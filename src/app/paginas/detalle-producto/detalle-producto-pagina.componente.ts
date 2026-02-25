import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GaleriaProductosComponente } from './ui/galeria-productos.componente';
import { InformacionProductoComponente } from './ui/informacion-producto.componente';
import { CaracteristicasProductoComponente } from './ui/caracteristicas-producto.componente';
import { ResenasProductoComponente } from './ui/resenas-producto.componente';
import { PreguntasFrecuentesProductoComponente } from './ui/preguntas-frecuentes-producto.componente';
import { ProductosRelacionadosComponente } from './ui/productos-relacionados.componente';

/**
 * Página detallada de un producto.
 */
@Component({
  selector: 'app-pagina-detalle-producto',
  standalone: true,
  imports: [
    CommonModule,
    GaleriaProductosComponente,
    InformacionProductoComponente,
    CaracteristicasProductoComponente,
    ResenasProductoComponente,
    PreguntasFrecuentesProductoComponente,
    ProductosRelacionadosComponente
  ],
  template: `
    <article class="product-page">
      <div class="product-detail-page">
        <div class="container">
          <div class="product-top-row">
            <div class="gallery-col">
              <app-galeria-productos></app-galeria-productos>
            </div>
            <div class="info-col">
              <app-informacion-producto></app-informacion-producto>
            </div>
          </div>

          <div class="product-details-tabs">
            <app-caracteristicas-producto></app-caracteristicas-producto>
            <app-resenas-producto></app-resenas-producto>
            <app-preguntas-frecuentes-producto></app-preguntas-frecuentes-producto>
          </div>

          <app-productos-relacionados></app-productos-relacionados>
        </div>
      </div>
    </article>
  `,
  styles: [`
    .product-page {
      padding-top: 2rem;
      padding-bottom: 4rem;
      background: var(--background);
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 1rem;
    }
    .main-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      margin-bottom: 4rem;
    }
    .secondary-grid {
      display: grid;
      grid-template-columns: 1fr 1.5fr;
      gap: 4rem;
      margin-bottom: 4rem;
    }
    
    @media (max-width: 968px) {
      .main-grid, .secondary-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `]
})
export class PaginaDetalleProducto { }
