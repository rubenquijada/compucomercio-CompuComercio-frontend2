import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chips-busqueda',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="chips-container">
      <div class="chip-group">
        <label>Búsquedas populares</label>
        <div class="chip-list">
          <button class="chip">Erfeta gratis</button>
          <button class="chip">Términos relacionados</button>
        </div>
      </div>
      
      <div class="chip-group">
        <label>Búsquedas registradas</label>
        <div class="chip-list">
          <div class="skeleton-chip"></div>
          <div class="skeleton-chip"></div>
          <div class="skeleton-chip"></div>
        </div>
      </div>

      <div class="action-chips">
        <button class="action-chip active">Filtros activos</button>
        <button class="action-chip">Ordenar por: ▼</button>
        <button class="action-chip">Ofertas</button>
        <button class="menu-chip">☰</button>
      </div>
    </div>
  `,
  styles: [`
    .chips-container {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }
    .chip-group label {
      display: block;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-main);
      margin-bottom: 0.75rem;
    }
    .chip-list {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;
    }
    .chip {
      padding: 0.5rem 1rem;
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      font-size: 0.875rem;
      cursor: pointer;
      transition: var(--transition);
    }
    .chip:hover {
      border-color: var(--primary);
      color: var(--primary);
    }
    .skeleton-chip {
      height: 8px;
      background: var(--border);
      border-radius: 4px;
      width: 80px;
    }
    .action-chips {
      display: flex;
      gap: 0.75rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
    }
    .action-chip {
      padding: 0.5rem 1rem;
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
    }
    .action-chip.active {
      background: var(--primary-light);
      border-color: var(--primary);
      color: var(--primary);
    }
    .menu-chip {
      padding: 0.5rem 0.75rem;
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      cursor: pointer;
    }
  `]
})
export class ChipsBusquedaComponente { }
