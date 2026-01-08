import { Injectable } from '@nestjs/common';

export interface ChartData {
  name: string;
  value: number;
}

export interface PerformanceData {
  month: string;
  current: number;
  target: number;
}

export interface TrendData {
  month: string;
  primary: number;
  secondary: number;
}

export interface MockDataResponse {
  treatmentsDistribution: ChartData[];
  patientsByCategory: ChartData[];
  sessionsCompleted: ChartData[];
  performanceComparison?: PerformanceData[];
  trends?: TrendData[];
}

@Injectable()
export class MockDataService {
  generateMockData(): MockDataResponse {
    return {
      treatmentsDistribution: [
        { name: 'Fisioterapia Ortopédica', value: 40 },
        { name: 'Fisioterapia Neurológica', value: 25 },
        { name: 'Fisioterapia Respiratória', value: 20 },
        { name: 'Pilates Terapêutico', value: 15 }
      ],
      patientsByCategory: [
        { name: 'Adultos', value: 50 },
        { name: 'Idosos', value: 30 },
        { name: 'Crianças', value: 20 }
      ],
      sessionsCompleted: [
        { name: 'Concluídas', value: 70 },
        { name: 'Em Andamento', value: 20 },
        { name: 'Canceladas', value: 10 }
      ],
      performanceComparison: [
        { month: 'Jan', current: 85, target: 80 },
        { month: 'Fev', current: 92, target: 85 },
        { month: 'Mar', current: 78, target: 90 },
        { month: 'Abr', current: 95, target: 88 },
        { month: 'Mai', current: 88, target: 90 },
        { month: 'Jun', current: 93, target: 92 }
      ],
      trends: [
        { month: 'Jan', primary: 120, secondary: 100 },
        { month: 'Fev', primary: 135, secondary: 110 },
        { month: 'Mar', primary: 128, secondary: 115 },
        { month: 'Abr', primary: 145, secondary: 120 },
        { month: 'Mai', primary: 138, secondary: 125 },
        { month: 'Jun', primary: 150, secondary: 130 }
      ]
    };
  }

  generateDynamicMockData(): MockDataResponse {
    // Gera dados aleatórios mas realistas
    const treatments = this.generateRandomDistribution([
      'Fisioterapia Ortopédica',
      'Fisioterapia Neurológica',
      'Fisioterapia Respiratória',
      'Pilates Terapêutico'
    ]);

    const patients = this.generateRandomDistribution([
      'Adultos',
      'Idosos',
      'Crianças'
    ]);

    const sessions = this.generateRandomDistribution([
      'Concluídas',
      'Em Andamento',
      'Canceladas'
    ]);

    return {
      treatmentsDistribution: treatments,
      patientsByCategory: patients,
      sessionsCompleted: sessions
    };
  }

  private generateRandomDistribution(names: string[]): ChartData[] {
    const values: number[] = [];
    let remaining = 100;

    // Gera valores aleatórios para cada categoria
    for (let i = 0; i < names.length - 1; i++) {
      const max = Math.min(remaining, 50); // Limita o máximo para distribuição mais realista
      const min = Math.max(5, remaining - (names.length - i - 1) * 30); // Garante valores mínimos
      const value = Math.floor(Math.random() * (max - min + 1)) + min;
      values.push(value);
      remaining -= value;
    }

    // O último valor recebe o restante
    values.push(remaining);

    return names.map((name, index) => ({
      name,
      value: values[index]
    }));
  }
}

