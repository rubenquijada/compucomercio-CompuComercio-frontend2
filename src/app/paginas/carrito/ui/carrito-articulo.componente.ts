import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicioCarrito, ArticuloCarrito } from '../../../nucleo/servicios/carrito.servicio';

/**
 * Componente que representa un artículo individual dentro de la lista del carrito.
 */
@Component({
  selector: 'app-articulo-carrito',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-item">
      <div class="product-info-group">
        <div class="product-image">
          <span class="img-placeholder">💻</span>
        </div>
        <div class="product-details">
          <h3 class="product-name">{{ articulo.nombre }}</h3>
          <span class="sku">SKU: {{ articulo.codigo }}</span>
          <div class="rating">★★★★☆</div>
          <span class="selected-option">Gris Espacial</span>
          
          <div class="item-footer">
            <button class="text-btn">Guardar para después</button>
            <button class="text-btn danger" (click)="sCarrito.eliminarDelCarrito(articulo.id)">Eliminar</button>
          </div>
        </div>
      </div>

      <div class="item-pricing">
        <span class="unit-price">{{ articulo.precio | currency }}</span>
        
        <div class="quantity-control">
          <div class="quantity-picker">
            <button (click)="sCarrito.actualizarCantidad(articulo.id, -1)">-</button>
            <span class="val">{{ articulo.cantidad }}</span>
            <button (click)="sCarrito.actualizarCantidad(articulo.id, 1)">+</button>
          </div>
          <span class="line-total">{{ (articulo.precio * articulo.cantidad) | currency }}</span>
        </div>

        <div class="subtotal-dropdown">
          <button class="dropdown-btn">Subtotal ▾</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-item {
      display: flex;
      justify-content: space-between;
      padding: 1.5rem 0;
      border-bottom: 1px solid var(--border);
      gap: 2rem;
    }

    .product-info-group {
      display: flex;
      gap: 1.5rem;
      flex: 1;
    }

    .product-image {
      width: 120px;
      height: 120px;
      background: var(--background);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 3rem;
      border: 1px solid var(--border);
    }

    .product-details {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .product-name {
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--text-main);
    }

    .sku {
      font-size: 0.8rem;
      color: var(--text-muted);
    }

    .rating {
      color: #f59e0b;
      font-size: 0.8rem;
      margin: 0.25rem 0;
    }

    .selected-option {
      font-size: 0.875rem;
      color: var(--text-main);
      margin-bottom: 0.5rem;
    }

    .item-footer {
      display: flex;
      gap: 1rem;
      margin-top: auto;
    }

    .text-btn {
      background: none;
      border: none;
      padding: 0;
      font-size: 0.8rem;
      color: var(--primary);
      cursor: pointer;
      text-decoration: underline;
    }

    .text-btn.danger {
      color: #ef4444;
    }

    .item-pricing {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 1rem;
      min-width: 140px;
    }

    .unit-price {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-main);
    }

    .quantity-control {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      gap: 0.5rem;
    }

    .quantity-picker {
      display: flex;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }

    .quantity-picker button {
      padding: 0.25rem 0.75rem;
      background: white;
      border: none;
      cursor: pointer;
      font-weight: 700;
    }

    .quantity-picker .val {
      padding: 0 1rem;
      display: flex;
      align-items: center;
      font-weight: 600;
      border-left: 1px solid var(--border);
      border-right: 1px solid var(--border);
    }

    .line-total {
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text-main);
    }

    .subtotal-dropdown .dropdown-btn {
      background: #f1f5f9;
      border: 1px solid var(--border);
      padding: 0.25rem 0.75rem;
      border-radius: var(--radius-lg);
      font-size: 0.75rem;
      font-weight: 600;
      cursor: pointer;
    }
  `]
})
export class ComponenteArticuloCarrito {
  @Input({ alias: 'item', required: true }) articulo!: ArticuloCarrito;
  sCarrito = inject(ServicioCarrito);
}
