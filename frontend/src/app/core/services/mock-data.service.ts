import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private apiUrl = 'http://localhost:3000/api/mock-data';

  constructor(private http: HttpClient) {}

  getMockData(): Observable<MockDataResponse> {
    return this.http.get<MockDataResponse>(this.apiUrl);
  }
}

