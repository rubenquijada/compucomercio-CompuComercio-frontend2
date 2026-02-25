import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ServicioVistaRapida } from '../../../nucleo/servicios/vista-rapida.servicio';
import { ServicioCarrito } from '../../../nucleo/servicios/carrito.servicio';

@Component({
  selector: 'app-lista-resultados-busqueda',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="results-list">
      <div class="result-item" *ngFor="let item of [1,2,3]" (click)="alNavegar(item)">
        <div class="item-image"></div>
        <div class="item-content">
          <div class="item-header">
            <div>
              <h3>Nombre del producto</h3>
              <span class="item-code">CODE12{{item}}</span>
              <p class="item-attrs">Atributos clave del producto</p>
            </div>
            <span class="item-price">$0.00</span>
          </div>
          <div class="item-actions">
            <span class="item-badge">En oferta</span>
            <div class="btn-group">
              <button class="btn btn-secondary" (click)="alVistaRapida($event, item)">Vista rápida</button>
              <button class="btn btn-primary" (click)="alAgregarAlCarrito($event, item)">Añadir</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .results-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .result-item {
      display: flex;
      gap: 1.5rem;
      padding: 1.5rem;
      background: white;
      border-radius: var(--radius-xl);
      border: 1px solid var(--border);
      transition: var(--transition);
      cursor: pointer;
    }
    .result-item:hover {
      box-shadow: var(--shadow-md);
      border-color: var(--primary);
    }
    .item-image {
      width: 140px;
      height: 140px;
      background: var(--background);
      border-radius: var(--radius-lg);
      flex-shrink: 0;
    }
    .item-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    h3 {
      font-size: 1.25rem;
      margin-bottom: 0.25rem;
    }
    .item-code {
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .item-attrs {
      font-size: 0.875rem;
      margin-top: 0.5rem;
    }
    .item-price {
      font-size: 1.5rem;
      font-weight: 800;
    }
    .item-actions {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 1rem;
    }
    .item-badge {
      background: var(--primary-light);
      color: var(--primary);
      padding: 0.25rem 0.75rem;
      border-radius: 2rem;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .btn-group {
      display: flex;
      gap: 0.75rem;
    }
    .btn-group .btn {
      font-size: 0.875rem;
      padding: 0.5rem 1rem;
    }
  `]
})
export class ListaResultadosBusquedaComponente {
  private sVistaRapida = inject(ServicioVistaRapida);
  private sCarrito = inject(ServicioCarrito);
  private router = inject(Router);

  alVistaRapida(event: Event, id: number) {
    event.preventDefault();
    event.stopPropagation();
    this.sVistaRapida.abrir({
      id: 'CODE12' + id,
      nombre: 'Producto ' + id,
      codigo: 'CODE12' + id,
      precio: '$0.00'
    });
  }

  alAgregarAlCarrito(event: Event, id: number) {
    event.stopPropagation();
    this.sCarrito.agregarAlCarrito({
      id: 'CODE12' + id,
      nombre: 'Producto ' + id,
      codigo: 'CODE12' + id,
      precio: '$0.00'
    });
  }

  alNavegar(id: number) {
    this.router.navigate(['/producto', 'CODE12' + id]);
  }
}
