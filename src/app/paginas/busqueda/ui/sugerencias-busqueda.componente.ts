import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sugerencias-busqueda',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="suggestions-footer">
      <div class="card-container">
        <div class="suggestion-header-card">
          <h4>También buscaron</h4>
          <p>También bus</p>
        </div>
        <div class="suggestion-card" *ngFor="let item of [1,2,3]"></div>
      </div>
    </section>
  `,
  styles: [`
    .suggestions-footer {
      margin-top: 4rem;
      padding: 2rem 0;
      border-top: 1px solid var(--border);
    }
    .card-container {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      gap: 1.5rem;
    }
    .suggestion-header-card {
      padding: 1.5rem;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      background: white;
    }
    .suggestion-header-card h4 {
      font-size: 1.125rem;
      margin-bottom: 0.5rem;
    }
    .suggestion-header-card p {
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .suggestion-card {
      height: 100px;
      background: var(--background);
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
    }
  `]
})
export class SugerenciasBusquedaComponente { }
