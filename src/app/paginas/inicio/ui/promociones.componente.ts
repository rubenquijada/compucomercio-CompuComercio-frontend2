import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-promociones',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="promotions-container">
      <h3>Banners y promociones</h3>
      <div class="banners-grid">
        <div class="banner">Promoción 1</div>
        <div class="banner">Promoción 2</div>
      </div>
    </section>
  `,
  styles: [`
    .promotions-container {
      padding: 40px 20px;
      text-align: center;
      background-color: #f9f9f9;
    }
    .banners-grid {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      justify-content: center;
      margin-top: 20px;
    }
    .banner {
      flex: 1;
      min-width: 300px;
      height: 150px;
      background-color: #d0d0d0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      color: #666;
      border-radius: 4px;
    }
  `]
})
export class ComponentePromociones { }
