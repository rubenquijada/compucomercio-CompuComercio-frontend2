import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-galeria-productos',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="gallery-container">
      <div class="main-image">
        <!-- Placeholder for main product image -->
        <div class="image-box">
          <span class="icon">💻</span>
        </div>
      </div>
      <div class="thumbnails">
        <div class="thumb active"></div>
        <div class="thumb"></div>
        <div class="thumb"></div>
      </div>
    </div>
  `,
  styles: [`
    .gallery-container {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .main-image {
      width: 100%;
      aspect-ratio: 1;
      background: white;
      border-radius: var(--radius-xl);
      border: 1px solid var(--border);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }
    .image-box {
      font-size: 8rem;
    }
    .thumbnails {
      display: flex;
      gap: 1rem;
    }
    .thumb {
      width: 80px;
      height: 80px;
      background: white;
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      cursor: pointer;
      transition: var(--transition);
    }
    .thumb:hover {
      border-color: var(--primary);
      transform: translateY(-2px);
    }
    .thumb.active {
      border-color: var(--primary);
      box-shadow: 0 0 0 2px var(--primary-light);
    }
  `]
})
export class GaleriaProductosComponente { }
