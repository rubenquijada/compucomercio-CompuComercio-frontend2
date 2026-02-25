import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ServicioVistaRapida } from '../../nucleo/servicios/vista-rapida.servicio';
import { ServicioCarrito } from '../../nucleo/servicios/carrito.servicio';
import { desvanecer, deslizarY } from '../../compartido/animaciones';

/**
 * Componente de Vista Rápida que muestra un resumen del producto en un modal animado.
 */
@Component({
  selector: 'app-vista-rapida',
  standalone: true,
  imports: [CommonModule],
  animations: [desvanecer, deslizarY],
  template: `
    <div class="modal-backdrop" *ngIf="svRapida.estaAbierto()" (click)="svRapida.cerrar()" @desvanecer>
      <div class="modal-content glass" (click)="$event.stopPropagation()" @deslizarY>
        <button class="close-btn" (click)="svRapida.cerrar()">×</button>
        
        <div class="modal-body">
          <div class="product-visual">
            <div class="main-image">💻</div>
            <span class="img-caption">Vista previa del producto</span>
          </div>

          <div class="product-details">
            <h2 class="title">{{ svRapida.productoSeleccionado()?.nombre || 'Producto' }}</h2>
            <span class="code">{{ svRapida.productoSeleccionado()?.codigo || 'REF-000' }}</span>
            
            <div class="rating">
              <span class="stars">★★★★★</span>
              <span class="reviews">(48 reseñas)</span>
            </div>
            
            <div class="price-row">
              <span class="price">{{ svRapida.productoSeleccionado()?.precio || '$0.00' }}</span>
              <span class="discount-badge">-15%</span>
            </div>

            <div class="selectors">
              <div class="selector-group">
                <label>Color</label>
                <div class="color-dots">
                  <span class="dot active" style="background: #000"></span>
                  <span class="dot" style="background: #ccc"></span>
                  <span class="dot" style="background: #4f46e5"></span>
                </div>
              </div>
              
              <div class="quantity-row">
                <div class="quantity-picker">
                  <button (click)="cantidad = (cantidad > 1 ? cantidad - 1 : 1)">−</button>
                  <span class="val">{{ cantidad }}</span>
                  <button (click)="cantidad = cantidad + 1">+</button>
                </div>
                <span class="stock-status">✓ En stock</span>
              </div>
            </div>

            <div class="actions">
              <button class="btn btn-primary" (click)="alComprarAhora()">Comprar Ahora</button>
              <button class="btn btn-secondary" (click)="alAgregarAlCarrito()">Al Carrito</button>
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <div class="trust-icons">
            <span>🛡️ Garantía de 2 años</span>
            <span>🚚 Envío express</span>
            <span>🔄 Devolución gratuita</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(15, 23, 42, 0.4);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1rem;
    }

    .modal-content {
      background: rgba(255, 255, 255, 0.9);
      width: 100%;
      max-width: 650px;
      border-radius: var(--radius-2xl);
      box-shadow: var(--shadow-xl);
      position: relative;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.5);
    }

    .close-btn {
      position: absolute;
      top: 1.5rem;
      right: 1.5rem;
      background: var(--background-alt);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      font-size: 1.25rem;
      color: var(--text-muted);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: var(--transition);
      z-index: 10;
    }

    .close-btn:hover { 
      background: var(--text-main);
      color: white;
      transform: rotate(90deg);
    }
    
    .modal-body {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 2.5rem;
      padding: 3rem;
    }

    .product-visual {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .main-image {
      width: 100%;
      aspect-ratio: 1;
      background: var(--background-alt);
      border-radius: var(--radius-xl);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 6rem;
      box-shadow: inset 0 2px 4px 0 rgba(0,0,0,0.05);
    }

    .img-caption { 
      font-size: 0.75rem; 
      color: var(--text-light); 
      text-align: center;
      font-weight: 500;
    }
    
    .product-details { display: flex; flex-direction: column; gap: 1rem; }
    .title { font-size: 1.75rem; font-weight: 800; line-height: 1.2; }
    .code { font-size: 0.8rem; color: var(--text-muted); font-weight: 600; letter-spacing: 0.05em; }
    .stars { color: #f59e0b; font-size: 1.1rem; }
    .reviews { font-size: 0.8rem; color: var(--text-light); margin-left: 0.5rem; }
    
    .price-row { display: flex; align-items: center; gap: 1rem; margin: 0.5rem 0; }
    .price { font-size: 2rem; font-weight: 800; color: var(--text-main); }
    .discount-badge { 
      background: var(--danger); 
      color: white; 
      padding: 0.2rem 0.6rem; 
      border-radius: var(--radius-md); 
      font-size: 0.8rem; 
      font-weight: 700; 
    }
    
    .selectors { 
      display: flex; 
      flex-direction: column; 
      gap: 1.25rem; 
      padding: 1.5rem 0; 
      border-top: 1px solid var(--border-light);
      border-bottom: 1px solid var(--border-light);
    }
    
    .selector-group label {
      display: block;
      font-size: 0.8rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
      text-transform: uppercase;
      color: var(--text-muted);
    }

    .color-dots { display: flex; gap: 0.75rem; }
    .dot { 
      width: 24px; 
      height: 24px; 
      border-radius: 50%; 
      cursor: pointer; 
      border: 2px solid transparent;
      transition: var(--transition-fast);
    }
    .dot.active { border-color: var(--primary); transform: scale(1.2); }

    .quantity-row { display: flex; align-items: center; gap: 1.5rem; }
    .quantity-picker { 
      display: flex; 
      background: var(--background-alt);
      border-radius: var(--radius-lg); 
      overflow: hidden; 
      padding: 0.25rem;
    }
    .quantity-picker button { 
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: white; 
      border: none; 
      cursor: pointer; 
      border-radius: var(--radius-md);
      font-weight: 700;
      transition: var(--transition-fast);
    }
    .quantity-picker button:hover { background: var(--primary); color: white; }
    .quantity-picker .val { 
      width: 40px;
      display: flex; 
      align-items: center; 
      justify-content: center;
      font-weight: 700; 
    }
    .stock-status { font-size: 0.85rem; font-weight: 600; color: var(--success); }
    
    .actions { display: flex; gap: 1rem; margin-top: 1rem; }
    .actions .btn { flex: 1; }
 
    .modal-footer { 
      background: var(--background-alt); 
      padding: 1.25rem;
    }
    .trust-icons { 
      display: flex; 
      justify-content: center; 
      gap: 2rem; 
      font-size: 0.75rem; 
      font-weight: 600; 
      color: var(--text-muted); 
    }
    
    @media (max-width: 640px) {
      .modal-body { grid-template-columns: 1fr; gap: 2rem; padding: 2rem; }
      .main-image { font-size: 4rem; }
      .actions { flex-direction: column; }
    }
  `]
})
export class ComponenteVistaRapida {
  svRapida = inject(ServicioVistaRapida);
  sCarrito = inject(ServicioCarrito);
  cantidad = 1;

  alAgregarAlCarrito() {
    const producto = this.svRapida.productoSeleccionado();
    if (producto) {
      this.sCarrito.agregarAlCarrito(producto, this.cantidad);
      this.svRapida.cerrar();
      this.resatear();
    }
  }

  alComprarAhora() {
    this.alAgregarAlCarrito();
  }

  private resatear() {
    this.cantidad = 1;
  }
}
