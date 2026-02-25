import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-barra-lateral-filtros',
  standalone: true,
  imports: [CommonModule],
  template: `
    <aside class="filter-sidebar">
      <div class="sidebar-header">
        <h3>Filtros</h3>
        <button class="clear-all">Limpiar</button>
      </div>
      
      <div class="filter-sections">
        <div class="filter-section">
          <label>Categorías</label>
          <button class="filter-option active">Laptops</button>
          <button class="filter-option">Monitores</button>
          <button class="filter-option">Teclados</button>
        </div>

        <div class="filter-section">
          <label>Marca</label>
          <button class="filter-option">Predator</button>
          <button class="filter-option">Razer</button>
          <button class="filter-option">Logitech</button>
        </div>

        <div class="filter-section">
          <label>Rango de precio</label>
          <input type="range" class="price-slider">
        </div>
      </div>
    </aside>
  `,
  styles: [`
    .filter-sidebar {
      width: 280px;
      padding: 1.5rem;
      background: white;
      border-radius: var(--radius-xl);
      margin: 1rem;
      box-shadow: var(--shadow-sm);
      height: fit-content;
      position: sticky;
      top: 5rem;
    }
    .sidebar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }
    h3 {
      font-size: 1.125rem;
      font-weight: 700;
      color: var(--text-main);
    }
    .clear-all {
      background: none;
      border: none;
      color: var(--primary);
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
    }
    .filter-sections {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .filter-section label {
      display: block;
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin-bottom: 0.75rem;
    }
    .filter-option {
      display: block;
      width: 100%;
      text-align: left;
      padding: 0.625rem 0.75rem;
      background: none;
      border: 1px solid transparent;
      border-radius: var(--radius-lg);
      font-size: 0.9375rem;
      color: var(--text-main);
      cursor: pointer;
      transition: var(--transition);
      margin-bottom: 0.25rem;
    }
    .filter-option:hover {
      background: var(--background);
      color: var(--primary);
    }
    .filter-option.active {
      background: var(--primary-light);
      color: var(--primary);
      font-weight: 600;
    }
    .price-slider {
      width: 100%;
      accent-color: var(--primary);
      cursor: pointer;
    }
  `]
})
export class BarraLateralFiltrosComponente { }
