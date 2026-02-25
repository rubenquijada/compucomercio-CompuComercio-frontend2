import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ServicioCarrito } from '../../../nucleo/servicios/carrito.servicio';
import { ServicioPago } from '../../../nucleo/servicios/pago.servicio';

/**
 * Componente final del proceso de pago.
 */
@Component({
  selector: 'app-pago',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="step-container">
      <section class="payment-header">
        <h3>Finalizar compra</h3>
        
        <div class="pay-item-preview">
          <div class="item-card">
            <span class="icon">📦</span>
            <div class="details">
              <span class="name">Envío a domicilio</span>
              <span class="user-contact">{{ sPago.direccion().nombre }}</span>
              <p class="address">{{ sPago.direccion().calle }}, {{ sPago.direccion().ciudad }}</p>
              <span class="phone">{{ sPago.direccion().telefono }}</span>
            </div>
          </div>

          <div class="item-card cart-link">
            <span class="icon">💻</span>
            <div class="details">
              <span class="name">Resumen del carrito</span>
              <span class="sku">{{ sCarrito.totalProductos() }} productos</span>
              <button class="text-link" (click)="alEditarCarrito()">Editar carrito</button>
            </div>
          </div>
        </div>

        <button class="btn btn-outline full-width" (click)="alEditarCarrito()">Editar carrito</button>
      </section>

      <section class="payment-method">
        <div class="method-box">
          <span class="icon">💳</span>
          <div class="details">
            <span class="name">Método de pago</span>
            <span class="card-num">**** 4842</span>
            <span class="holder">Titular de la tarjeta</span>
            <span class="expiry">📅 **** MM/AA</span>
            <button class="change-link">Cambiar</button>
          </div>
        </div>

        <button class="btn btn-primary full-width pay-btn" (click)="alPagar()">Pagar ahora</button>
      </section>

      <section class="shipping-summary">
        <div class="method-line">
          <span class="name">{{ sPago.metodoEnvioSeleccionado().nombre }}</span>
          <div class="prices">
            <div class="line"><span>Envío</span><span>{{ sPago.metodoEnvioSeleccionado().precio | currency }}</span></div>
            <div class="line"><span>Impuestos</span><span>{{ sCarrito.impuesto() | currency }}</span></div>
          </div>
        </div>
        <div class="total-line">
          <span>Total</span>
          <span>{{ (sCarrito.totalTotal() + sPago.metodoEnvioSeleccionado().precio) | currency }}</span>
        </div>
      </section>

      <section class="extra-actions">
        <h3>Acciones adicionales</h3>
        <div class="btn-group">
          <button class="btn btn-outline">Compartir compra</button>
          <button class="btn btn-outline">Guardar para más tarde</button>
        </div>
        
        <div class="security-footer">
          <span>🛡️ SSL</span>
          <span>Pago seguro</span>
          <span>Asistencia 24/7</span>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .step-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    h3 { font-size: 1.2rem; font-weight: 800; margin-bottom: 1.25rem; }

    section {
      padding: 1.5rem;
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      background: white;
    }

    .pay-item-preview {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .item-card {
      padding: 1rem;
      border: 1px solid var(--border);
      border-radius: var(--radius-xl);
      display: flex;
      gap: 0.75rem;
    }

    .item-card .icon {
      font-size: 1.5rem;
      width: 40px;
      height: 40px;
      background: var(--background);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .details { display: flex; flex-direction: column; gap: 0.25rem; font-size: 0.8rem; }
    .details .name { font-weight: 800; font-size: 0.85rem; color: var(--text-main); }
    .details .sku { color: var(--text-muted); }

    .text-link { 
      background: none; border: none; padding: 0;
      color: var(--text-main); text-decoration: underline;
      cursor: pointer; text-align: left;
    }

    .full-width { width: 100%; }

    .method-box {
      display: flex;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .method-box .details { position: relative; flex: 1; }
    .change-link {
      position: absolute;
      top: 0;
      right: 0;
      background: none;
      border: none;
      text-decoration: underline;
      cursor: pointer;
    }

    .pay-btn {
      background: black;
      color: white;
      padding: 1rem;
      font-size: 1rem;
    }

    .shipping-summary {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .method-line {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      font-weight: 700;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .prices {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
      text-align: right;
      font-size: 0.9rem;
      color: var(--text-muted);
    }

    .prices .line { display: flex; justify-content: flex-end; gap: 1rem; }

    .total-line {
      display: flex;
      justify-content: space-between;
      font-size: 1.25rem;
      font-weight: 800;
    }

    .btn-group {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-bottom: 1.5rem;
    }

    .security-footer {
      display: flex;
      justify-content: center;
      gap: 2rem;
      font-size: 0.75rem;
      color: var(--text-muted);
      font-weight: 600;
    }
  `]
})
export class ComponentePagoFinal implements OnInit {
  sCarrito = inject(ServicioCarrito);
  sPago = inject(ServicioPago);
  router = inject(Router);

  ngOnInit() {
    this.sPago.establecerPaso(3);
  }

  alEditarCarrito() {
    this.router.navigate(['/carrito']);
  }

  alPagar() {
    alert('¡Gracias por su compra! (Simulada)');
    this.sCarrito.vaciarCarrito();
    this.router.navigate(['/pago/exito']);
  }
}
