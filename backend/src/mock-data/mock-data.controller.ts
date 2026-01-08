import { Controller, Get } from '@nestjs/common';
import { MockDataService } from './mock-data.service';

@Controller('api/mock-data')
export class MockDataController {
  constructor(private readonly mockDataService: MockDataService) {}

  @Get()
  getMockData() {
    // Usar generateMockData() para dados fixos ou generateDynamicMockData() para dados aleatórios
    return this.mockDataService.generateMockData();
  }
}

