import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatGridListModule } from '@angular/material/grid-list';
import { ContentService } from '../../../core/services/content.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatIconModule, MatGridListModule],
  template: `
    <div class="dashboard">
      <h1>Dashboard</h1>
      <p class="subtitle">Visão geral do conteúdo da landing page</p>

      <mat-grid-list cols="4" rowHeight="150px" gutterSize="16px" class="stats-grid">
        <mat-grid-tile>
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">medical_services</mat-icon>
                <div>
                  <div class="stat-value">{{ tratamentosCount }}</div>
                  <div class="stat-label">Tratamentos</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile>
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">star</mat-icon>
                <div>
                  <div class="stat-value">{{ diferenciaisCount }}</div>
                  <div class="stat-label">Diferenciais</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile>
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">description</mat-icon>
                <div>
                  <div class="stat-value">{{ quemSomosParagraphs }}</div>
                  <div class="stat-label">Parágrafos</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>

        <mat-grid-tile>
          <mat-card class="stat-card">
            <mat-card-content>
              <div class="stat-content">
                <mat-icon class="stat-icon">check_circle</mat-icon>
                <div>
                  <div class="stat-value">100%</div>
                  <div class="stat-label">Conteúdo</div>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </mat-grid-tile>
      </mat-grid-list>

      <div class="quick-actions">
        <h2>Ações Rápidas</h2>
        <div class="actions-grid">
          <mat-card class="action-card" routerLink="/admin/hero">
            <mat-card-content>
              <mat-icon>edit</mat-icon>
              <h3>Editar Hero</h3>
              <p>Atualizar título e subtítulo da página inicial</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="action-card" routerLink="/admin/tratamentos">
            <mat-card-content>
              <mat-icon>add_circle</mat-icon>
              <h3>Gerenciar Tratamentos</h3>
              <p>Adicionar, editar ou remover tratamentos</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="action-card" routerLink="/admin/diferenciais">
            <mat-card-content>
              <mat-icon>star</mat-icon>
              <h3>Gerenciar Diferenciais</h3>
              <p>Adicionar, editar ou remover diferenciais</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="action-card" routerLink="/admin/footer">
            <mat-card-content>
              <mat-icon>settings</mat-icon>
              <h3>Configurações</h3>
              <p>Editar informações de contato e footer</p>
            </mat-card-content>
          </mat-card>

          <mat-card class="action-card" routerLink="/admin/statistics">
            <mat-card-content>
              <mat-icon>bar_chart</mat-icon>
              <h3>Estatísticas</h3>
              <p>Visualizar gráficos e métricas da clínica</p>
            </mat-card-content>
          </mat-card>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 20px 0;
    }

    .dashboard h1 {
      font-size: 2.5rem;
      margin-bottom: 8px;
      color: #2e7d32;
    }

    .subtitle {
      color: #666;
      margin-bottom: 32px;
    }

    .stats-grid {
      margin-bottom: 40px;
    }

    .stat-card {
      height: 100%;
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: white;
    }

    .stat-content {
      display: flex;
      align-items: center;
      gap: 16px;
      height: 100%;
    }

    .stat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      opacity: 0.9;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: 500;
      line-height: 1;
    }

    .stat-label {
      font-size: 0.9rem;
      opacity: 0.9;
      margin-top: 4px;
    }

    .quick-actions h2 {
      font-size: 1.8rem;
      margin-bottom: 24px;
      color: #2e7d32;
    }

    .actions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
    }

    .action-card {
      cursor: pointer;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .action-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    }

    .action-card mat-card-content {
      text-align: center;
      padding: 24px;
    }

    .action-card mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      color: #4caf50;
      margin-bottom: 16px;
    }

    .action-card h3 {
      font-size: 1.2rem;
      margin-bottom: 8px;
      color: #2e7d32;
    }

    .action-card p {
      color: #666;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .stats-grid {
        mat-grid-list {
          cols: 2;
        }
      }

      .actions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  tratamentosCount = 0;
  diferenciaisCount = 0;
  quemSomosParagraphs = 0;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.tratamentosCount = this.contentService.getTratamentos().length;
    this.diferenciaisCount = this.contentService.getDiferenciais().length;
    this.quemSomosParagraphs = this.contentService.getQuemSomosContent().paragraphs.length;
  }
}

