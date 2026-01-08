import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType, TooltipItem } from 'chart.js';
import { MockDataService, ChartData as MockChartData } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    BaseChartDirective
  ],
  template: `
    <section class="statistics section">
      <div class="container">
        <h2 class="section-title">Estatísticas da Clínica</h2>
        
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
            </mat-card-content>
          </mat-card>
        </div>

        <ng-template #loadingTemplate>
          <div class="loading-container">
            <mat-spinner diameter="50"></mat-spinner>
            <p>Carregando estatísticas...</p>
          </div>
        </ng-template>
      </div>
    </section>
  `,
  styles: [`
    .statistics {
      background: #f5f5f5;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 30px;
      margin-top: 30px;
    }

    .chart-card {
      padding: 20px;
    }

    .chart-card mat-card-title {
      font-size: 1.2rem;
      color: #2e7d32;
      margin-bottom: 20px;
    }

    .chart-card canvas {
      max-height: 300px;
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

    @media (max-width: 768px) {
      .charts-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
    }
  `]
})
export class StatisticsComponent implements OnInit {
  loading = true;
  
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
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12
          }
        }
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

  private lightenColor(color: string, percent: number): string {
    const num = parseInt(color.replace('#', ''), 16);
    const r = Math.min(255, (num >> 16) + percent * 255);
    const g = Math.min(255, ((num >> 8) & 0x00FF) + percent * 255);
    const b = Math.min(255, (num & 0x0000FF) + percent * 255);
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  }
}

