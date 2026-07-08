import { Module } from '@nestjs/common';
import { JobsService } from './jobs.service';
import { JobsController } from './jobs.controller';
import { JobsRepository } from './jobs.repository';
import { SmartRelocationService } from './smart-relocation.service';
import { SearchIndexService } from '../common/search-index.service';

@Module({
  providers: [
    JobsService,
    JobsRepository,
    SmartRelocationService,
    SearchIndexService,
  ],
  controllers: [JobsController],
  exports: [JobsService, JobsRepository, SmartRelocationService],
})
export class JobsModule {}
