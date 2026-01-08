import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType, TooltipItem } from 'chart.js';
import { MockDataService, ChartData as MockChartData } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-statistics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    NgChartsModule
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
      color: #5D3A9B;
      margin-bottom: 20px;
      font-family: 'Roboto', sans-serif;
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
  treatmentsChartType: 'doughnut' = 'doughnut'; // Gráfico de rosca
  patientsChartType: 'doughnut' = 'doughnut';
  sessionsChartType: 'doughnut' = 'doughnut';

  // Dados dos gráficos
  treatmentsChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: []
  };

  patientsChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: []
  };

  sessionsChartData: ChartData<'doughnut'> = {
    labels: [],
    datasets: []
  };

  // Opções dos gráficos (Donut/Rosca)
  chartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    cutout: '60%', // Cria o efeito donut/rosca
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            family: 'Roboto, sans-serif',
            size: 12
          },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          family: 'Roboto, sans-serif',
          size: 14,
          weight: 'bold'
        },
        bodyFont: {
          family: 'Roboto, sans-serif',
          size: 13
        },
        callbacks: {
          label: (context: TooltipItem<'doughnut'>) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return `${label}: ${value}%`;
          }
        }
      }
    },
    elements: {
      arc: {
        borderWidth: 0,
        borderRadius: 8 // Bordas arredondadas
      }
    }
  } as ChartConfiguration<'doughnut'>['options'];

  // Cores para os gráficos (Design System)
  private primaryColor = '#5D3A9B'; // Roxo - categoria principal
  private secondaryColor = '#00BFA6'; // Turquesa - segunda categoria
  private neutralColor = '#E0E0E0'; // Cinza - outros

  constructor(private mockDataService: MockDataService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.mockDataService.getMockData().subscribe({
      next: (data) => {
        this.treatmentsChartData = this.mapToChartData(data.treatmentsDistribution, []);
        this.patientsChartData = this.mapToChartData(data.patientsByCategory, []);
        this.sessionsChartData = this.mapToChartData(data.sessionsCompleted, []);
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar dados:', error);
        this.loading = false;
      }
    });
  }

  private mapToChartData(data: MockChartData[], colors: string[]): ChartData<'doughnut'> {
    // Ordena dados por valor (maior primeiro) para aplicar cores corretas
    const sortedData = [...data].sort((a, b) => b.value - a.value);
    
    // Aplica cores: Roxo para maior, Turquesa para segundo, Cinza para outros
    const chartColors = sortedData.map((item, index) => {
      if (index === 0) return this.primaryColor; // Roxo para maior
      if (index === 1) return this.secondaryColor; // Turquesa para segundo
      return this.neutralColor; // Cinza para outros
    });

    return {
      labels: sortedData.map(item => item.name),
      datasets: [{
        data: sortedData.map(item => item.value),
        backgroundColor: chartColors,
        borderColor: 'transparent',
        borderWidth: 0,
        hoverBackgroundColor: chartColors.map(c => this.lightenColor(c, 0.15)),
        hoverBorderWidth: 2,
        hoverBorderColor: '#fff'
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

