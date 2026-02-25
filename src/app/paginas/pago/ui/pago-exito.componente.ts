import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ServicioCarrito } from '../../../nucleo/servicios/carrito.servicio';
import { ServicioPago } from '../../../nucleo/servicios/pago.servicio';

/**
 * Componente que muestra la confirmación de éxito tras el pago.
 */
@Component({
  selector: 'app-checkout-success',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="success-container">
      <div class="header-back">
        <button class="back-link" routerLink="/">🔙 Pedido confirmado</button>
      </div>

      <div class="confirmation-hero">
        <div class="check-circle">✓</div>
        <h1>Pedido recibido #{{ orderId }}</h1>
        <p>Gracias por tu compra. Su pedido está siendo procesado.</p>
      </div>

      <div class="success-grid">
        <div class="main-info">
          <section class="order-summary-card">
            <h3>Resumen del pedido</h3>
            <div class="product-mini-box">
              <div class="visual">💻</div>
              <div class="details">
                <span class="name">Resumen de compra</span>
                <span class="sku">Referencia: {{ orderId }}</span>
                <span class="desc">Pedido procesado correctamente.</span>
              </div>
            </div>
            <div class="mini-totals">
              <div class="row"><span>Subtotal:</span><span>$0.00</span></div>
              <div class="row total"><span>Total</span><span>$0.00</span></div>
            </div>
            <button class="btn btn-outline full-width">Ver pedido</button>
          </section>

          <section class="next-payments">
            <h3>Siguientes pasos</h3>
            <div class="payment-item">
              <div class="small-box"></div>
              <div class="details">
                <span class="name">Confirmación de envío</span>
                <span class="desc">Próximamente</span>
                <div class="qty-price">
                  <span>Cantidad: 1</span>
                  <span>$0.00</span>
                </div>
              </div>
            </div>
            <button class="btn btn-primary full-width">Detalles</button>
          </section>

          <section class="complements">
            <h3>Complementos para tu producto</h3>
            <div class="comp-grid">
              <div class="comp-card" *ngFor="let i of [1,2,3]">
                <div class="comp-visual"></div>
                <button class="btn btn-outline btn-sm">Añadir</button>
              </div>
            </div>
          </section>
        </div>

        <aside class="sidebar-info">
          <section class="steps-card">
            <h3>Información relevante</h3>
            <ul class="steps-list">
              <li>
                <span class="icon">🚚</span>
                <div class="text">
                  <strong>Envío y seguimiento</strong>
                  <p>Te notificaremos cuando tu pedido sea enviado.</p>
                </div>
              </li>
              <li>
                <span class="icon">📄</span>
                <div class="text">
                  <strong>Facturación</strong>
                  <p>Se ha enviado una copia del recibo a tu correo.</p>
                </div>
              </li>
              <li>
                <span class="icon">🎧</span>
                <div class="text">
                  <strong>Devoluciones</strong>
                  <p>Consulta nuestra <a href="#">política</a></p>
                </div>
              </li>
              <li>
                <span class="icon">👤</span>
                <div class="text">
                  <strong>Soporte</strong>
                  <p>Chat en vivo • <a href="#">Llamar</a></p>
                </div>
              </li>
            </ul>
          </section>

          <section class="actions-card">
            <h3>Seguir comprando</h3>
            <div class="action-buttons">
              <button class="btn btn-outline full-width">Compartir compra</button>
              <button class="btn btn-outline full-width">Guardar para más tarde</button>
            </div>
          </section>

          <div class="security-badges">
            <span class="badge">PCI</span>
            <span class="badge">✓ SSL</span>
            <p>Compra segura • Asistencia 24/7</p>
          </div>
        </aside>
      </div>
    </div>
  `,
  styles: [`
    .success-container {
      max-width: 900px;
      margin: 0 auto;
      padding: 1rem;
    }

    .back-link {
      background: none; border: none; font-weight: 700; cursor: pointer; font-size: 1.1rem;
      margin-bottom: 2rem;
    }

    .confirmation-hero {
      text-align: center;
      margin-bottom: 3rem;
    }

    .check-circle {
      width: 60px; height: 60px; background: white; border: 2px solid black; border-radius: 50%;
      display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 1.5rem;
    }

    .confirmation-hero h1 { font-size: 1.75rem; font-weight: 800; margin-bottom: 0.5rem; }
    .confirmation-hero p { color: var(--text-muted); font-size: 0.95rem; }

    .success-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 2rem;
    }

    section {
      background: white; border: 1px solid var(--border); border-radius: var(--radius-xl);
      padding: 1.5rem; margin-bottom: 1.5rem;
    }

    h3 { font-size: 1rem; font-weight: 800; margin-bottom: 1.25rem; }

    .product-mini-box {
      display: flex; gap: 1rem; padding: 1rem; border: 1px solid var(--border); border-radius: var(--radius-lg);
      margin-bottom: 1rem;
    }

    .visual { width: 50px; height: 50px; background: var(--background); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; }
    .details { display: flex; flex-direction: column; gap: 0.125rem; font-size: 0.85rem; }
    .details .name { font-weight: 700; }
    .details .sku, .details .desc { color: var(--text-muted); font-size: 0.75rem; }

    .mini-totals { padding: 1rem 0; font-size: 0.9rem; }
    .mini-totals .row { display: flex; justify-content: space-between; margin-bottom: 0.5rem; }
    .mini-totals .total { font-weight: 800; border-top: 1px solid var(--border); padding-top: 0.5rem; }

    .payment-item {
      display: flex; gap: 1rem; padding: 1rem; border: 1px solid var(--border); border-radius: var(--radius-lg);
      margin-bottom: 1rem;
    }

    .small-box { width: 40px; height: 40px; background: var(--background); border-radius: 4px; border: 1px solid var(--border); }
    .qty-price { display: flex; justify-content: space-between; margin-top: 0.5rem; font-weight: 700; width: 100%; }

    .comp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .comp-card { display: flex; flex-direction: column; gap: 0.5rem; }
    .comp-visual { aspect-ratio: 1; background: var(--background); border: 1px solid var(--border); border-radius: 8px; }
    .btn-sm { padding: 0.25rem; font-size: 0.75rem; font-weight: 700; }

    .steps-list { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 1.25rem; }
    .steps-list li { display: flex; gap: 1rem; align-items: flex-start; }
    .steps-list .icon { font-size: 1.25rem; width: 30px; }
    .steps-list .text { font-size: 0.85rem; }
    .steps-list strong { display: block; margin-bottom: 0.125rem; }
    .steps-list p { color: var(--text-muted); margin: 0; }

    .action-buttons { display: flex; flex-direction: column; gap: 0.75rem; }

    .security-badges { text-align: center; margin-top: 2rem; color: var(--text-muted); font-size: 0.75rem; font-weight: 600; }
    .badge { border: 1px solid var(--border); padding: 0.2rem 0.5rem; border-radius: 4px; margin: 0 0.25rem; }

    @media (max-width: 768px) {
      .success-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ComponentePagoExito implements OnInit {
  orderId = '1234';
  sCarrito = inject(ServicioCarrito);
  sPago = inject(ServicioPago);

  ngOnInit() {
    this.sPago.establecerPaso(1);
  }
}
