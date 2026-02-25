import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicioCarrito } from '../../../nucleo/servicios/carrito.servicio';
import { Router } from '@angular/router';

@Component({
  selector: 'app-informacion-producto',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-info-container">
      <nav class="breadcrumb">Categoría > Subcategoría</nav>
      <h1 class="product-title">Nombre del Producto Premium</h1>
      <span class="product-code">REF: CODE123</span>
      
      <div class="price-section">
        <span class="current-price">$1,499.00</span>
        <div class="badges">
          <span class="badge">Envío gratis</span>
          <span class="badge">1 año de garantía</span>
        </div>
      </div>

      <div class="selectors">
        <div class="selector-group">
          <label>Variante</label>
          <select class="custom-select">
            <option>Seleccionar variante</option>
            <option>Color Negro</option>
            <option>Color Plata</option>
          </select>
        </div>
        
        <div class="stock-action">
          <div class="quantity-picker">
            <button class="q-btn" (click)="cantidad = (cantidad > 1 ? cantidad - 1 : 1)">-</button>
            <span class="q-val">{{ cantidad }} en stock</span>
            <button class="q-btn" (click)="cantidad = cantidad + 1">+</button>
          </div>
          <span class="stock-status">En stock</span>
        </div>
      </div>

      <div class="action-buttons">
        <button class="btn btn-secondary flex-1" (click)="alComprarAhora()">Comprar ahora</button>
        <button class="btn btn-primary flex-1" (click)="alAgregarAlCarrito()">Añadir al carrito</button>
      </div>

      <p class="delivery-info">Recíbelo el próximo martes</p>
    </div>
  `,
  styles: [`
    .product-info-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .breadcrumb {
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .product-title {
      font-size: 2.5rem;
      font-weight: 800;
      line-height: 1.1;
      color: var(--text-main);
    }
    .product-code {
      font-size: 0.875rem;
      color: var(--text-muted);
      font-weight: 500;
    }
    .price-section {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }
    .current-price {
      font-size: 3rem;
      font-weight: 800;
      color: var(--text-main);
    }
    .badges {
      display: flex;
      gap: 0.75rem;
    }
    .badge {
      padding: 0.375rem 0.75rem;
      background: var(--background);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      font-size: 0.75rem;
      font-weight: 600;
    }
    .selectors {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      padding: 1.5rem 0;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
    }
    .selector-group label {
      display: block;
      font-size: 0.875rem;
      font-weight: 600;
      margin-bottom: 0.5rem;
    }
    .custom-select {
      width: 100%;
      padding: 0.75rem;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      outline: none;
    }
    .stock-action {
      display: flex;
      align-items: center;
      gap: 1.5rem;
    }
    .quantity-picker {
      display: flex;
      align-items: center;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }
    .q-btn {
      padding: 0.5rem 1rem;
      background: white;
      border: none;
      cursor: pointer;
      font-size: 1.25rem;
    }
    .q-val {
      padding: 0 1rem;
      font-weight: 600;
      font-size: 0.875rem;
    }
    .stock-status {
      font-size: 0.875rem;
      font-weight: 600;
      color: #10b981;
    }
    .action-buttons {
      display: flex;
      gap: 1rem;
    }
    .flex-1 { flex: 1; }
    .delivery-info {
      font-size: 0.875rem;
      color: var(--text-muted);
    }
  `]
})
export class InformacionProductoComponente {
  sCarrito = inject(ServicioCarrito);
  router = inject(Router);
  cantidad = 1;

  alAgregarAlCarrito() {
    this.sCarrito.agregarAlCarrito({
      id: 'PROD-DETALLE',
      nombre: 'Nombre del Producto Premium',
      codigo: 'REF: CODE123',
      precio: '$1,499.00'
    }, this.cantidad);
  }

  alComprarAhora() {
    this.alAgregarAlCarrito();
    this.router.navigate(['/carrito']);
  }
}
