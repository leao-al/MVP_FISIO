import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChartData {
  name: string;
  value: number;
}

export interface MockDataResponse {
  treatmentsDistribution: ChartData[];
  patientsByCategory: ChartData[];
  sessionsCompleted: ChartData[];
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

