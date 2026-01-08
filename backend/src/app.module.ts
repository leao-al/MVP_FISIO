import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module';
import { MockDataModule } from './mock-data/mock-data.module';

@Module({
  imports: [HealthModule, MockDataModule],
})
export class AppModule {}

