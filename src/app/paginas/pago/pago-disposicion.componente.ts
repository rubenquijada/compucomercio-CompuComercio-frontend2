import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ServicioPago } from '../../nucleo/servicios/pago.servicio';

/**
 * Disposición principal para el proceso de pago.
 * Muestra un stepper con los pasos del checkout.
 */
@Component({
  selector: 'app-disposicion-pago',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="checkout-wrapper">
      <header class="checkout-header">
        <h2 class="brand">CompuComercio ▾</h2>
        
        <nav class="stepper">
          <div class="step" [class.active]="sPago.pasoActual() === 1" routerLink="paso-1" routerLinkActive="active-link">
            <span class="num">1</span>
            <span class="label">Resumen</span>
          </div>
          <div class="divider"></div>
          <div class="step" [class.active]="sPago.pasoActual() === 2" routerLink="paso-2" routerLinkActive="active-link">
            <span class="num">2</span>
            <span class="label">Confirmar</span>
          </div>
          <div class="divider"></div>
          <div class="step" [class.active]="sPago.pasoActual() === 3" routerLink="paso-3" routerLinkActive="active-link">
            <span class="num">3</span>
            <span class="label">Pagar</span>
          </div>
        </nav>
      </header>

      <main class="checkout-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .checkout-wrapper {
      max-width: 800px;
      margin: 0 auto;
      padding: 2rem 1rem;
      min-height: 100vh;
    }

    .checkout-header {
      margin-bottom: 2.5rem;
    }

    .brand {
      font-size: 1.5rem;
      font-weight: 800;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .stepper {
      display: flex;
      align-items: center;
      gap: 1rem;
      color: var(--text-muted);
      font-size: 0.9rem;
      padding-bottom: 1rem;
      border-bottom: 1px solid var(--border);
    }

    .step {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      font-weight: 500;
      transition: var(--transition);
    }

    .step.active {
      color: var(--text-main);
      font-weight: 700;
    }

    .step .num {
      font-weight: 800;
    }

    .active-link {
      border-bottom: 2px solid black;
      margin-bottom: -1.1rem;
      padding-bottom: 1rem;
    }

    .divider {
      height: 1px;
      width: 30px;
      background: var(--border);
    }

    .checkout-content {
      animation: fadeIn 0.4s ease;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class ComponenteDisposicionPago {
  sPago = inject(ServicioPago);
}
