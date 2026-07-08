import { Module } from '@nestjs/common';
import { CompaniesService } from './companies.service';
import { CompaniesController } from './companies.controller';
import { CompaniesRepository } from './companies.repository';
import { SearchIndexService } from '../common/search-index.service';

@Module({
  providers: [CompaniesService, CompaniesRepository, SearchIndexService],
  controllers: [CompaniesController],
  exports: [CompaniesService, CompaniesRepository],
})
export class CompaniesModule {}
