import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barra-lateral-destacados',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="featured-sidebar">
      <div class="sidebar-header">
        <span>☰</span>
        <h3>Fucreos dusducta</h3>
      </div>
      
      <div class="featured-list">
        <div class="mini-card" *ngFor="let item of [1,2,3]">
          <div class="mini-image"></div>
          <div class="mini-info">
            <h4>Nombre del producto</h4>
            <span class="code">CODE123</span>
            <span class="price">$0.00</span>
            <span class="badge" [class.stock]="item < 3" [class.sale]="item === 3">
              {{ item < 3 ? 'En stock' : 'En oferta' }}
            </span>
          </div>
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .featured-sidebar {
      width: 260px;
      flex-shrink: 0;
      background: white;
      border-radius: var(--radius-xl);
      border: 1px solid var(--border);
      overflow: hidden;
      height: fit-content;
    }
    .sidebar-header {
      padding: 1rem;
      display: flex;
      align-items: center;
      gap: 0.75rem;
      border-bottom: 1px solid var(--border);
      background: var(--background);
    }
    .sidebar-header h3 {
      font-size: 1rem;
      font-weight: 700;
    }
    .featured-list {
      display: flex;
      flex-direction: column;
    }
    .mini-card {
      display: flex;
      gap: 0.75rem;
      padding: 1rem;
      border-bottom: 1px solid var(--border);
    }
    .mini-card:last-child {
      border-bottom: none;
    }
    .mini-image {
      width: 60px;
      height: 60px;
      background: var(--background);
      border-radius: var(--radius-lg);
      flex-shrink: 0;
    }
    .mini-info h4 {
      font-size: 0.875rem;
      margin-bottom: 0.25rem;
    }
    .code {
      display: block;
      font-size: 0.75rem;
      color: var(--text-muted);
    }
    .price {
      display: block;
      font-weight: 700;
      margin: 0.25rem 0;
    }
    .badge {
      display: inline-block;
      padding: 0.125rem 0.5rem;
      border-radius: 1rem;
      font-size: 0.7rem;
      font-weight: 600;
    }
    .badge.stock {
      background: var(--primary-light);
      color: var(--primary);
    }
    .badge.sale {
      background: #fef2f2;
      color: #ef4444;
    }
  `]
})
export class BarraLateralDestacadosComponente { }
