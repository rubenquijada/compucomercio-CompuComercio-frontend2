import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponenteArticuloListaProductos } from './articulo-lista-productos.componente';

@Component({
  selector: 'app-lista-productos',
  standalone: true,
  imports: [CommonModule, ComponenteArticuloListaProductos],
  template: `
    <div class="product-list">
      <app-articulo-lista-productos *ngFor="let i of [1,2,3]" [enOferta]="i < 3"></app-articulo-lista-productos>
    </div>
  `,
  styles: [`
    .product-list {
      display: flex;
      flex-direction: column;
    }
  `]
})
export class ListaProductosComponente { }
