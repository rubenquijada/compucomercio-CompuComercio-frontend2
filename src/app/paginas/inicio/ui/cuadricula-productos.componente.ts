import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ServicioVistaRapida } from '../../../nucleo/servicios/vista-rapida.servicio';
import { ServicioCarrito } from '../../../nucleo/servicios/carrito.servicio';
import { cascada } from '../../../compartido/animaciones';

@Component({
  selector: 'app-cuadricula-productos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  animations: [cascada],
  template: `
    <section class="products-section">
      <div class="section-header">
        <h2>Productos Destacados</h2>
        <p>Seleccionados especialmente para ti</p>
      </div>
      <div class="product-grid" [@cascada]="4">
        <div class="product-card" *ngFor="let item of [1,2,3,4]">
          <div class="product-image" [routerLink]="['/producto', 'CODE' + item]">
            <div class="badge">Nuevo</div>
            <button class="quick-view-overlay" (click)="alVistaRapida($event, item)">
              Vista Rápida
            </button>
          </div>
          <div class="product-info">
            <span class="category">Electrónica</span>
            <div [routerLink]="['/producto', 'CODE' + item]" style="cursor: pointer;">
              <h3>Nombre del producto {{item}}</h3>
            </div>
            <div class="price-row">
              <span class="price">$299.00</span>
              <button class="add-cart-btn" title="Añadir al carrito" (click)="alAgregarAlCarrito($event, item)">
                <span>+</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .products-section {
      padding: 4rem 1rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    h2 {
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-main);
      margin-bottom: 0.5rem;
    }
    .section-header p {
      color: var(--text-muted);
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
      gap: 2rem;
    }
    .product-card {
      background: white;
      border-radius: var(--radius-xl);
      overflow: hidden;
      transition: var(--transition);
      border: 1px solid var(--border);
      position: relative;
    }
    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 25px -5px rgb(0 0 0 / 0.1);
      border-color: var(--primary);
    }
    .product-image {
      position: relative;
      height: 280px;
      background-color: var(--primary-light);
      background-image: linear-gradient(135deg, #e0e7ff 0%, #f1f5f9 100%);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .quick-view-overlay {
      position: absolute;
      bottom: 1rem;
      left: 50%;
      transform: translateX(-50%) translateY(10px);
      background: white;
      color: var(--text-main);
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: var(--radius-lg);
      font-weight: 600;
      font-size: 0.8rem;
      box-shadow: var(--shadow-md);
      opacity: 0;
      transition: var(--transition);
      cursor: pointer;
      z-index: 5;
    }
    .product-card:hover .quick-view-overlay {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .quick-view-overlay:hover {
      background: var(--primary);
      color: white;
    }
    .badge {
      position: absolute;
      top: 1rem;
      left: 1rem;
      background: var(--primary);
      color: white;
      padding: 0.25rem 0.75rem;
      border-radius: 2rem;
      font-size: 0.75rem;
      font-weight: 600;
      z-index: 1;
    }
    .product-info {
      padding: 1.5rem;
    }
    .category {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text-muted);
      font-weight: 600;
    }
    h3 {
      font-size: 1.125rem;
      margin: 0.5rem 0 1rem;
      color: var(--text-main);
    }
    .price-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .price {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-main);
    }
    .add-cart-btn {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      border: 1px solid var(--border);
      background: white;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: var(--transition);
      font-size: 1.5rem;
      color: var(--text-main);
    }
    .add-cart-btn:hover {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }
  `]
})
export class CuadriculaProductosComponente {
  private sVistaRapida = inject(ServicioVistaRapida);
  private sCarrito = inject(ServicioCarrito);

  alVistaRapida(event: Event, id: number) {
    event.preventDefault();
    event.stopPropagation();
    this.sVistaRapida.abrir({
      id: 'CODE' + id,
      nombre: 'Producto Destacado ' + id,
      codigo: 'CODE-0' + id,
      precio: '$299.00'
    });
  }

  alAgregarAlCarrito(event: Event, id: number) {
    event.stopPropagation();
    this.sCarrito.agregarAlCarrito({
      id: 'CODE' + id,
      nombre: 'Producto Destacado ' + id,
      codigo: 'CODE-0' + id,
      precio: '$299.00'
    });
  }
}
