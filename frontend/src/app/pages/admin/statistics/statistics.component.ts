import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType, TooltipItem } from 'chart.js';
import { MockDataService, ChartData as MockChartData } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-admin-statistics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    BaseChartDirective
  ],
  template: `
    <div class="admin-statistics">
      <h1>Estatísticas da Clínica</h1>
      <p class="subtitle">Visualização de dados e métricas da clínica</p>

      <div class="charts-grid" *ngIf="!loading; else loadingTemplate">
        <!-- Gráfico 1: Distribuição de Tratamentos -->
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Distribuição de Tratamentos</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <canvas
              baseChart
              [data]="treatmentsChartData"
              [type]="treatmentsChartType"
              [options]="chartOptions"
            ></canvas>
            <div class="chart-legend">
              <div *ngFor="let item of treatmentsData" class="legend-item">
                <span class="legend-color" [style.background-color]="getColorForIndex(treatmentsData.indexOf(item))"></span>
                <span class="legend-label">{{ item.name }}</span>
                <span class="legend-value">{{ item.value }}%</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Gráfico 2: Pacientes por Categoria -->
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Pacientes por Categoria</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <canvas
              baseChart
              [data]="patientsChartData"
              [type]="patientsChartType"
              [options]="chartOptions"
            ></canvas>
            <div class="chart-legend">
              <div *ngFor="let item of patientsData" class="legend-item">
                <span class="legend-color" [style.background-color]="getColorForIndex(patientsData.indexOf(item))"></span>
                <span class="legend-label">{{ item.name }}</span>
                <span class="legend-value">{{ item.value }}%</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Gráfico 3: Sessões Concluídas -->
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Sessões Concluídas</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <canvas
              baseChart
              [data]="sessionsChartData"
              [type]="sessionsChartType"
              [options]="chartOptions"
            ></canvas>
            <div class="chart-legend">
              <div *ngFor="let item of sessionsData" class="legend-item">
                <span class="legend-color" [style.background-color]="getColorForIndex(sessionsData.indexOf(item))"></span>
                <span class="legend-label">{{ item.name }}</span>
                <span class="legend-value">{{ item.value }}%</span>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <ng-template #loadingTemplate>
        <div class="loading-container">
          <mat-spinner diameter="50"></mat-spinner>
          <p>Carregando estatísticas...</p>
        </div>
      </ng-template>

      <!-- Resumo de Dados -->
      <div class="summary-cards" *ngIf="!loading">
        <mat-card class="summary-card">
          <mat-card-content>
            <h3>Total de Tratamentos</h3>
            <p class="summary-value">{{ treatmentsData.length }}</p>
            <p class="summary-label">Tipos diferentes</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="summary-card">
          <mat-card-content>
            <h3>Categorias de Pacientes</h3>
            <p class="summary-value">{{ patientsData.length }}</p>
            <p class="summary-label">Faixas etárias</p>
          </mat-card-content>
        </mat-card>

        <mat-card class="summary-card">
          <mat-card-content>
            <h3>Status de Sessões</h3>
            <p class="summary-value">{{ sessionsData.length }}</p>
            <p class="summary-label">Estados diferentes</p>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .admin-statistics {
      padding: 20px 0;
    }

    .admin-statistics h1 {
      font-size: 2rem;
      margin-bottom: 8px;
      color: #2e7d32;
    }

    .subtitle {
      color: #666;
      margin-bottom: 32px;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 30px;
      margin-bottom: 40px;
    }

    .chart-card {
      padding: 24px;
    }

    .chart-card mat-card-title {
      font-size: 1.3rem;
      color: #2e7d32;
      margin-bottom: 20px;
    }

    .chart-card canvas {
      max-height: 300px;
      margin-bottom: 20px;
    }

    .chart-legend {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 1px solid #e0e0e0;
    }

    .legend-item {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 12px;
      padding: 8px;
      border-radius: 4px;
      transition: background-color 0.2s;
    }

    .legend-item:hover {
      background-color: #f5f5f5;
    }

    .legend-color {
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 2px solid #fff;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .legend-label {
      flex: 1;
      font-weight: 500;
      color: #333;
    }

    .legend-value {
      font-weight: 600;
      color: #2e7d32;
      font-size: 1.1rem;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      gap: 20px;
    }

    .loading-container p {
      color: #666;
      font-size: 1.1rem;
    }

    .summary-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 40px;
    }

    .summary-card {
      text-align: center;
      padding: 24px;
      background: linear-gradient(135deg, #4caf50 0%, #388e3c 100%);
      color: white;
    }

    .summary-card h3 {
      font-size: 1rem;
      font-weight: 400;
      margin-bottom: 16px;
      opacity: 0.9;
    }

    .summary-value {
      font-size: 2.5rem;
      font-weight: 600;
      margin: 0;
      line-height: 1;
    }

    .summary-label {
      font-size: 0.9rem;
      opacity: 0.8;
      margin-top: 8px;
      margin-bottom: 0;
    }

    @media (max-width: 768px) {
      .charts-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }

      .summary-cards {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminStatisticsComponent implements OnInit {
  loading = true;
  
  // Dados brutos para legendas
  treatmentsData: MockChartData[] = [];
  patientsData: MockChartData[] = [];
  sessionsData: MockChartData[] = [];
  
  // Tipos de gráfico
  treatmentsChartType: ChartType = 'pie';
  patientsChartType: ChartType = 'pie';
  sessionsChartType: ChartType = 'pie';

  // Dados dos gráficos
  treatmentsChartData: ChartData<'pie'> = {
    labels: [],
    datasets: []
  };

  patientsChartData: ChartData<'pie'> = {
    labels: [],
    datasets: []
  };

  sessionsChartData: ChartData<'pie'> = {
    labels: [],
    datasets: []
  };

  // Opções dos gráficos
  chartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: false // Vamos usar legendas customizadas
      },
      tooltip: {
        callbacks: {
          label: (context: TooltipItem<'pie'>) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value}%`;
          }
        }
      }
    }
  };

  // Cores para os gráficos
  private colors = [
    '#4caf50',
    '#388e3c',
    '#2e7d32',
    '#1b5e20',
    '#81c784',
    '#a5d6a7'
  ];

  constructor(private mockDataService: MockDataService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.mockDataService.getMockData().subscribe({
      next: (data) => {
        // Salvar dados brutos para legendas
        this.treatmentsData = data.treatmentsDistribution;
        this.patientsData = data.patientsByCategory;
        this.sessionsData = data.sessionsCompleted;

        // Mapear para gráficos
        this.treatmentsChartData = this.mapToChartData(data.treatmentsDistribution, this.colors.slice(0, 4));
        this.patientsChartData = this.mapToChartData(data.patientsByCategory, this.colors.slice(0, 3));
        this.sessionsChartData = this.mapToChartData(data.sessionsCompleted, this.colors.slice(0, 3));
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar dados:', error);
        this.loading = false;
      }
    });
  }

  private mapToChartData(data: MockChartData[], colors: string[]): ChartData<'pie'> {
    return {
      labels: data.map(item => item.name),
      datasets: [{
        data: data.map(item => item.value),
        backgroundColor: colors,
        borderColor: '#fff',
        borderWidth: 2,
        hoverBackgroundColor: colors.map(c => this.lightenColor(c, 0.1))
      }]
    };
  }

  getColorForIndex(index: number): string {
    return this.colors[index % this.colors.length];
  }

  private lightenColor(color: string, percent: number): string {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + percent * 255);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + percent * 255);
    const b = Math.min(255, (num & 0x0000FF) + percent * 255);
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }
}

