import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ServicioCarrito } from '../../../nucleo/servicios/carrito.servicio';
import { ServicioPago } from '../../../nucleo/servicios/pago.servicio';

/**
 * Componente que muestra el resumen inicial antes de proceder al pago.
 */
@Component({
  selector: 'app-checkout-summary',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="step-container">
      <section class="order-preview">
        <h3>Resumen de pedido</h3>
        <div class="mini-cart">
          <div class="cart-item" *ngFor="let item of sCarrito.articulos()">
            <div class="item-visual">💻</div>
            <div class="item-info">
              <span class="name">{{ item.nombre }}</span>
              <span class="sku">SKU {{ item.codigo }}</span>
              <span class="desc">Descripción detallada del producto...</span>
              <span class="item-price">{{ item.precio | currency }}</span>
            </div>
          </div>
        </div>
        
        <div class="totals-preview">
          <div class="row">
            <span>Subtotal:</span>
            <span>{{ sCarrito.subtotal() | currency }}</span>
          </div>
          <div class="row total">
            <span>Total</span>
            <span>{{ sCarrito.subtotal() | currency }}</span>
          </div>
        </div>

        <button class="btn btn-outline full-width" (click)="alRevisarPedido()">Revisar pedido</button>
      </section>

      <section class="saved-methods">
        <h3>Método de envío</h3>
        <div class="address-card">
          <div class="card-header">
            <span class="username">{{ sPago.direccion().nombre }}</span>
            <button class="text-link">Cambiar</button>
          </div>
          <p class="address-text">
            {{ sPago.direccion().calle }}<br>
            {{ sPago.direccion().ciudad }}, {{ sPago.direccion().estado }} {{ sPago.direccion().codigoPostal }}
          </p>
          <button class="text-link">Cambiar</button>
        </div>

        <div class="summary-totals">
          <div class="row">
            <span>Subtotal</span>
            <span>{{ sCarrito.subtotal() | currency }}</span>
          </div>
          <div class="row">
            <span>Impuestos</span>
            <span>IVA (15%)</span>
          </div>
          <div class="row">
            <span>Estimado <small>(impuestos)</small></span>
            <span>{{ sCarrito.impuesto() | currency }}</span>
          </div>
        </div>

        <div class="footer-actions">
          <div class="security-badges">
            <span class="badge">PCI 🔒 SSL</span>
          </div>
          <button class="btn btn-primary" (click)="alSiguientePaso()">Pagar ahora</button>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .step-container {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    h3 {
      font-size: 1.25rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
    }

    section {
      padding: 1.5rem;
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      background: white;
    }

    .mini-cart {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
    }

    .cart-item {
      display: flex;
      gap: 1rem;
    }

    .item-visual {
      width: 60px;
      height: 60px;
      background: var(--background);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
    }

    .item-info {
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
    }

    .item-info .name { font-weight: 700; font-size: 0.95rem; }
    .item-info .sku { font-size: 0.75rem; color: var(--text-muted); }
    .item-info .desc { font-size: 0.75rem; color: var(--text-muted); }
    .item-info .item-price { font-weight: 600; font-size: 0.9rem; margin-top: 0.25rem; }

    .totals-preview {
      border-top: 1px solid var(--border);
      padding: 1rem 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .row {
      display: flex;
      justify-content: space-between;
      font-size: 0.95rem;
    }

    .row.total {
      font-weight: 800;
      font-size: 1.125rem;
      margin-top: 0.5rem;
    }

    .full-width { width: 100%; border: 1px solid var(--border); }

    .address-card {
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1rem;
      margin-bottom: 1.5rem;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 0.5rem;
    }

    .username { font-weight: 700; }
    .text-link { 
      background: none; border: none; padding: 0; 
      color: var(--text-main); text-decoration: underline; 
      font-size: 0.8rem; cursor: pointer;
    }

    .address-text {
      font-size: 0.875rem;
      color: var(--text-muted);
      line-height: 1.5;
      margin-bottom: 0.5rem;
    }

    .summary-totals {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin-bottom: 2rem;
    }

    .footer-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }

    .security-badges {
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--text-muted);
    }

    .badge {
      padding: 0.25rem 0.5rem;
      border: 1px solid var(--border);
      border-radius: 4px;
    }
  `]
})
export class ComponenteResumenPago implements OnInit {
  sCarrito = inject(ServicioCarrito);
  sPago = inject(ServicioPago);
  router = inject(Router);

  ngOnInit() {
    this.sPago.establecerPaso(1);
  }

  alRevisarPedido() {
    this.router.navigate(['/carrito']);
  }

  alSiguientePaso() {
    this.router.navigate(['/pago/paso-2']);
  }
}
