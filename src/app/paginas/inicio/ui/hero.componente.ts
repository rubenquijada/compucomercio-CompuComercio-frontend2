import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { deslizarY } from '../../../compartido/animaciones';

/**
 * Componente Hero principal para la página de inicio.
 * Presenta la propuesta de valor con una imagen de fondo y texto destacado.
 */
@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  animations: [deslizarY],
  template: `
    <section class="hero-container" @deslizarY>
      <div class="hero-bg"></div>
      <div class="hero-content">
        <span class="pre-title">Tecnología de Vanguardia</span>
        <h1>Descubre la era <span class="highlight">CompuComercio</span></h1>
        <p>Tu destino definitivo para hardware, software y estilo digital con envío express garantizado.</p>
        <div class="hero-actions">
          <button class="btn btn-primary btn-large">Comprar ahora</button>
          <button class="btn btn-outline btn-large" style="border-color: white; color: white;">Ver Catálogo</button>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .hero-container {
      position: relative;
      height: 600px;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
      overflow: hidden;
      margin: 1.5rem;
      border-radius: var(--radius-2xl);
      background: #0f172a;
      box-shadow: var(--shadow-xl);
    }
    .hero-bg {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.6) 0%, rgba(15, 23, 42, 0) 100%),
                  url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=2070') center/cover;
      opacity: 0.7;
      z-index: 0;
    }
    .hero-content {
      position: relative;
      z-index: 1;
      max-width: 850px;
      padding: 3rem;
    }
    .pre-title {
      display: inline-block;
      color: #818cf8;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.2rem;
      font-size: 0.85rem;
      margin-bottom: 1.5rem;
    }
    h1 {
      font-size: 4.5rem;
      font-weight: 800;
      color: white;
      margin-bottom: 1.5rem;
      line-height: 1.05;
      letter-spacing: -0.04em;
    }
    .highlight {
      background: linear-gradient(to right, #818cf8, #c084fc);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    p {
      font-size: 1.35rem;
      color: #cbd5e1;
      margin-bottom: 3rem;
      line-height: 1.6;
    }
    .hero-actions {
      display: flex;
      gap: 1.25rem;
      justify-content: center;
    }
    .btn-large {
      padding: 1.25rem 3rem;
      font-size: 1.125rem;
    }
    @media (max-width: 768px) {
      .hero-container { height: 500px; margin: 0; border-radius: 0; }
      h1 { font-size: 2.75rem; }
      p { font-size: 1.1rem; }
      .hero-actions { flex-direction: column; width: 100%; }
    }
  `]
})
export class ComponenteHero { }
