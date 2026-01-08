import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-diferenciais',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  template: `
    <section class="diferenciais section">
      <div class="container">
        <h2 class="section-title">Nossos Diferenciais</h2>
        <div class="diferenciais-grid">
          <div class="diferencial-item" *ngFor="let diferencial of diferenciais">
            <mat-icon class="diferencial-icon">{{ diferencial.icon }}</mat-icon>
            <h3>{{ diferencial.title }}</h3>
            <p>{{ diferencial.description }}</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .diferenciais {
      background: #f5f5f5;
    }

    .diferenciais-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 40px;
    }

    .diferencial-item {
      text-align: center;
      padding: 20px;
    }

    .diferencial-icon {
      font-size: 56px;
      width: 56px;
      height: 56px;
      color: #4caf50;
      margin-bottom: 16px;
    }

    .diferencial-item h3 {
      font-size: 1.2rem;
      font-weight: 500;
      margin-bottom: 12px;
      color: #2e7d32;
    }

    .diferencial-item p {
      color: #666;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .diferenciais-grid {
        grid-template-columns: 1fr;
        gap: 30px;
      }
    }
  `]
})
export class DiferenciaisComponent implements OnInit {
  diferenciais: any[] = [];

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.diferenciais$.subscribe(diferenciais => {
      this.diferenciais = diferenciais;
    });
  }
}

