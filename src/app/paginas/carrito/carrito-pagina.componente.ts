import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicioCarrito } from '../../nucleo/servicios/carrito.servicio';
import { ComponenteArticuloCarrito } from './ui/carrito-articulo.componente';
import { ComponenteResumenCarrito } from './ui/carrito-resumen.componente';
import { RouterLink } from '@angular/router';

/**
 * Página principal del carrito de compras.
 * Muestra la lista de artículos, el resumen de precios y opciones de cupón.
 */
@Component({
  selector: 'app-pagina-carrito',
  standalone: true,
  imports: [CommonModule, ComponenteArticuloCarrito, ComponenteResumenCarrito, RouterLink],
  template: `
    <div class="cart-container">
      <div class="cart-header">
        <div class="title-row">
          <span class="icon">🔒</span>
          <h1>Mi Carrito</h1>
        </div>
        <div class="header-info">
          <span>{{ sCarrito.totalProductos() }} artículos</span>
          <span class="divider">•</span>
          <span>Pago seguro</span>
          <span class="divider">•</span>
          <span>Devolución en 30 días</span>
        </div>
      </div>

      <div class="cart-layout">
        <div class="cart-items-section">
          <div class="items-list" *ngIf="sCarrito.articulos().length > 0; else emptyCart">
            <app-articulo-carrito *ngFor="let item of sCarrito.articulos()" [item]="item"></app-articulo-carrito>
          </div>
          
          <ng-template #emptyCart>
            <div class="empty-state">
              <span class="empty-icon">🛒</span>
              <h2>Tu carrito está vacío</h2>
              <p>¿No sabes qué elegir? Tenemos miles de productos esperándote.</p>
              <button class="btn btn-primary" routerLink="/">Explorar la tienda</button>
            </div>
          </ng-template>

          <div class="coupon-section" *ngIf="sCarrito.articulos().length > 0">
            <div class="coupon-input">
              <input type="text" placeholder="Código de descuento">
              <button class="btn">Aplicar</button>
            </div>
          </div>

          <div class="shipping-info-footer">
            <div class="info-grid">
              <div class="info-item">
                <span class="icon">🚚</span>
                <div>
                  <span class="label">Envío 24-48h</span>
                </div>
              </div>
              <div class="info-item">
                <span class="icon">🛡️</span>
                <span>Pago seguro</span>
              </div>
              <div class="payment-icons">
                <span class="pay-icon">VISA</span>
                <span class="pay-icon">MC</span>
                <span class="pay-icon">PP</span>
              </div>
            </div>
            
            <div class="extra-links">
              <a href="#">Política de envío</a>
              <a href="#">Devoluciones</a>
              <a href="#">Métodos de pago</a>
            </div>
          </div>
        </div>

        <div class="cart-summary-section" *ngIf="sCarrito.articulos().length > 0">
          <app-resumen-carrito></app-resumen-carrito>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 3rem 1rem;
    }

    .cart-header {
      margin-bottom: 3rem;
    }

    .title-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.5rem;
    }

    .title-row h1 {
      font-size: 2.25rem;
      font-weight: 800;
      color: var(--text-main);
    }

    .header-info {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--text-muted);
      font-size: 0.95rem;
    }

    .divider { color: var(--border); }

    .cart-layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 4rem;
      align-items: flex-start;
    }

    .items-list {
      border-top: 1px solid var(--border);
    }

    .empty-state {
      text-align: center;
      padding: 5rem 2rem;
      background: #f8fafc;
      border-radius: var(--radius-xl);
      border: 1px dashed var(--border);
    }

    .empty-icon {
      font-size: 4rem;
      display: block;
      margin-bottom: 1.5rem;
    }

    .empty-state h2 {
      margin-bottom: 0.5rem;
    }

    .empty-state p {
      color: var(--text-muted);
      margin-bottom: 2rem;
    }

    .coupon-section {
      margin-top: 2rem;
    }

    .coupon-input {
      display: flex;
      max-width: 400px;
      gap: 0.5rem;
    }

    .coupon-input input {
      flex: 1;
      padding: 0.75rem 1rem;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
    }

    .coupon-input button {
      background: white;
      border: 1px solid var(--border);
      padding: 0 1.5rem;
      border-radius: var(--radius-lg);
      font-weight: 600;
    }

    .shipping-info-footer {
      margin-top: 4rem;
      padding-top: 2rem;
      border-top: 1px solid var(--border);
    }

    .info-grid {
      display: flex;
      gap: 3rem;
      align-items: center;
      margin-bottom: 2rem;
    }

    .info-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--text-main);
    }

    .payment-icons {
      display: flex;
      gap: 0.75rem;
      font-weight: 800;
      color: var(--text-muted);
    }

    .extra-links {
      display: flex;
      gap: 2rem;
      border-top: 1px solid var(--border);
      padding-top: 1.5rem;
    }

    .extra-links a {
      color: var(--text-main);
      text-decoration: none;
      font-size: 0.9rem;
      font-weight: 500;
    }

    @media (max-width: 968px) {
      .cart-layout {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `]
})
export class PaginaCarrito {
  sCarrito = inject(ServicioCarrito);
}
