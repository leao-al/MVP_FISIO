import { Injectable } from '@nestjs/common';

export interface ChartData {
  name: string;
  value: number;
}

export interface MockDataResponse {
  treatmentsDistribution: ChartData[];
  patientsByCategory: ChartData[];
  sessionsCompleted: ChartData[];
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

