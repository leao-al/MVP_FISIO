import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-tratamentos',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  template: `
    <section class="tratamentos section">
      <div class="container">
        <h2 class="section-title">Nossos Tratamentos</h2>
        <div class="tratamentos-grid">
          <mat-card class="tratamento-card" *ngFor="let tratamento of tratamentos">
            <mat-card-content>
              <mat-icon class="card-icon">{{ tratamento.icon }}</mat-icon>
              <h3>{{ tratamento.title }}</h3>
              <p>{{ tratamento.description }}</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .tratamentos {
      background: white;
    }

    .tratamentos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
    }

    .tratamento-card {
      text-align: center;
      padding: 30px 20px;
      transition: transform 0.3s, box-shadow 0.3s;
      height: 100%;
    }

    .tratamento-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 16px rgba(0,0,0,0.15);
    }

    .card-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #4caf50;
      margin-bottom: 16px;
    }

    .tratamento-card h3 {
      font-size: 1.3rem;
      font-weight: 500;
      margin-bottom: 12px;
      color: #2e7d32;
    }

    .tratamento-card p {
      color: #666;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .tratamentos-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
    }
  `]
})
export class TratamentosComponent implements OnInit {
  tratamentos: any[] = [];

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.contentService.tratamentos$.subscribe(tratamentos => {
      this.tratamentos = tratamentos;
    });
  }
}

