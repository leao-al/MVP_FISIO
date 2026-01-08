import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType, TooltipItem } from 'chart.js';
import { MockDataService, ChartData as MockChartData, PerformanceData, TrendData } from '../../../core/services/mock-data.service';

@Component({
  selector: 'app-admin-statistics',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    NgChartsModule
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
              <div *ngFor="let item of getSortedData(treatmentsData); let i = index" class="legend-item">
                <span class="legend-color" [style.background-color]="getColorForIndex(i, treatmentsData)"></span>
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
              <div *ngFor="let item of getSortedData(patientsData); let i = index" class="legend-item">
                <span class="legend-color" [style.background-color]="getColorForIndex(i, patientsData)"></span>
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
              <div *ngFor="let item of getSortedData(sessionsData); let i = index" class="legend-item">
                <span class="legend-color" [style.background-color]="getColorForIndex(i, sessionsData)"></span>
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

      <!-- Gráfico de Barras Comparativo -->
      <div class="additional-charts" *ngIf="!loading && performanceData.length > 0">
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Performance: Atual vs Meta</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <canvas
              baseChart
              [data]="performanceChartData"
              [type]="performanceChartType"
              [options]="barChartOptions"
            ></canvas>
          </mat-card-content>
        </mat-card>

        <!-- Gráfico de Linhas -->
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Tendência de Atendimentos</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <canvas
              baseChart
              [data]="trendsChartData"
              [type]="trendsChartType"
              [options]="lineChartOptions"
            ></canvas>
          </mat-card-content>
        </mat-card>
      </div>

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
      color: #5D3A9B;
      font-family: 'Roboto', sans-serif;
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
      color: #5D3A9B;
      margin-bottom: 20px;
      font-family: 'Roboto', sans-serif;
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
      color: #5D3A9B;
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

    .additional-charts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 30px;
      margin-top: 40px;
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
      background: linear-gradient(135deg, #5D3A9B 0%, #00BFA6 100%);
      color: white;
      font-family: 'Roboto', sans-serif;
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

      .additional-charts {
        grid-template-columns: 1fr;
      }
    }

    .additional-charts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 30px;
      margin-top: 40px;
    }
  `]
})
export class AdminStatisticsComponent implements OnInit {
  loading = true;
  
  // Dados brutos para legendas
  treatmentsData: MockChartData[] = [];
  patientsData: MockChartData[] = [];
  sessionsData: MockChartData[] = [];
  performanceData: PerformanceData[] = [];
  trendsData: TrendData[] = [];
  
  // Tipos de gráfico
  treatmentsChartType: 'doughnut' = 'doughnut'; // Gráfico de rosca
  patientsChartType: 'doughnut' = 'doughnut';
  sessionsChartType: 'doughnut' = 'doughnut';
  performanceChartType: ChartType = 'bar'; // Gráfico de barras
  trendsChartType: ChartType = 'line'; // Gráfico de linhas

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

  // Dados para gráfico de barras
  performanceChartData: ChartData<'bar'> = {
    labels: [],
    datasets: []
  };

  // Dados para gráfico de linhas
  trendsChartData: ChartData<'line'> = {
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
        display: false // Vamos usar legendas customizadas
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

  // Opções para gráfico de barras
  barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            family: 'Roboto, sans-serif',
            size: 12
          },
          usePointStyle: true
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
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: '#E0E0E0'
        },
        border: {
          display: false
        },
        ticks: {
          font: {
            family: 'Roboto, sans-serif'
          }
        }
      },
      y: {
        grid: {
          color: '#E0E0E0'
        },
        border: {
          display: false
        },
        ticks: {
          font: {
            family: 'Roboto, sans-serif'
          }
        }
      }
    }
  };

  // Opções para gráfico de linhas
  lineChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            family: 'Roboto, sans-serif',
            size: 12
          },
          usePointStyle: true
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
        }
      }
    },
    scales: {
      x: {
        grid: {
          color: '#E0E0E0'
        },
        border: {
          display: false
        },
        ticks: {
          font: {
            family: 'Roboto, sans-serif'
          }
        }
      },
      y: {
        grid: {
          color: '#E0E0E0'
        },
        border: {
          display: false
        },
        ticks: {
          font: {
            family: 'Roboto, sans-serif'
          }
        }
      }
    },
    elements: {
      line: {
        tension: 0.4 // Suaviza as linhas
      },
      point: {
        radius: 4,
        hoverRadius: 6
      }
    }
  };

  // Cores para os gráficos (Design System)
  private primaryColor = '#5D3A9B'; // Roxo - categoria principal
  private secondaryColor = '#00BFA6'; // Turquesa - segunda categoria
  private neutralColor = '#E0E0E0'; // Cinza - outros
  private colors = [
    '#5D3A9B', // Roxo
    '#00BFA6', // Turquesa
    '#E0E0E0', // Cinza
    '#9C27B0', // Roxo claro (fallback)
    '#4DD0E1', // Turquesa claro (fallback)
    '#BDBDBD'  // Cinza médio (fallback)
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
        this.performanceData = data.performanceComparison || [];
        this.trendsData = data.trends || [];

        // Mapear para gráficos
        this.treatmentsChartData = this.mapToChartData(data.treatmentsDistribution, []);
        this.patientsChartData = this.mapToChartData(data.patientsByCategory, []);
        this.sessionsChartData = this.mapToChartData(data.sessionsCompleted, []);
        
        // Gráfico de barras
        if (data.performanceComparison && data.performanceComparison.length > 0) {
          this.performanceChartData = this.mapToBarChartData(data.performanceComparison);
        }

        // Gráfico de linhas
        if (data.trends && data.trends.length > 0) {
          this.trendsChartData = this.mapToLineChartData(data.trends);
        }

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

  getColorForIndex(index: number, data: MockChartData[]): string {
    if (index === 0) return this.primaryColor; // Roxo
    if (index === 1) return this.secondaryColor; // Turquesa
    return this.neutralColor; // Cinza
  }

  getSortedData(data: MockChartData[]): MockChartData[] {
    return [...data].sort((a, b) => b.value - a.value);
  }

  private mapToBarChartData(data: PerformanceData[]): ChartData<'bar'> {
    return {
      labels: data.map(item => item.month),
      datasets: [
        {
          label: 'Desempenho Atual',
          data: data.map(item => item.current),
          backgroundColor: this.secondaryColor, // Turquesa
          borderColor: this.secondaryColor,
          borderWidth: 0,
          borderRadius: 4,
          hoverBackgroundColor: this.lightenColor(this.secondaryColor, 0.15)
        },
        {
          label: 'Meta/Referência',
          data: data.map(item => item.target),
          backgroundColor: this.primaryColor, // Roxo
          borderColor: this.primaryColor,
          borderWidth: 0,
          borderRadius: 4,
          hoverBackgroundColor: this.lightenColor(this.primaryColor, 0.15)
        }
      ]
    };
  }

  private mapToLineChartData(data: TrendData[]): ChartData<'line'> {
    return {
      labels: data.map(item => item.month),
      datasets: [
        {
          label: 'Indicador Principal',
          data: data.map(item => item.primary),
          borderColor: this.primaryColor, // Roxo
          backgroundColor: 'rgba(93, 58, 155, 0.1)', // Roxo com transparência
          borderWidth: 3,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: this.primaryColor,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: 'Indicador Secundário',
          data: data.map(item => item.secondary),
          borderColor: this.secondaryColor, // Turquesa
          backgroundColor: 'rgba(0, 191, 166, 0.1)', // Turquesa com transparência
          borderWidth: 3,
          fill: false,
          tension: 0.4,
          pointBackgroundColor: this.secondaryColor,
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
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

