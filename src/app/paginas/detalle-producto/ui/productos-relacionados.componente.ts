import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-productos-relacionados',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="related-section">
      <h3>También te puede interesar</h3>
      <div class="product-grid">
        <div class="related-card" *ngFor="let i of [1,2,3,4]">
          <div class="card-image"></div>
          <div class="card-info">
            <h4>Producto Similar</h4>
            <span class="price">$899.00</span>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .related-section {
      padding-top: 4rem;
      border-top: 1px solid var(--border);
    }
    h3 {
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 2rem;
      text-align: center;
    }
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
      gap: 1.5rem;
    }
    .related-card {
      background: white;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      overflow: hidden;
      transition: var(--transition);
      cursor: pointer;
    }
    .related-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
      border-color: var(--primary);
    }
    .card-image {
      height: 180px;
      background: var(--primary-light);
    }
    .card-info {
      padding: 1rem;
      text-align: center;
    }
    .card-info h4 {
      font-size: 1rem;
      margin-bottom: 0.5rem;
    }
    .price {
      font-weight: 700;
      color: var(--primary);
    }
  `]
})
export class ProductosRelacionadosComponente { }
