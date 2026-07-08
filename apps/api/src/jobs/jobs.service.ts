import { Injectable, NotFoundException } from '@nestjs/common';
import { JobsRepository } from './jobs.repository';
import { SearchIndexService } from '../common/search-index.service';
import { SmartRelocationService } from './smart-relocation.service';
import { Result, createPaginatedResponse } from '@nestiva/shared';

@Injectable()
export class JobsService {
  constructor(
    private readonly jobsRepository: JobsRepository,
    private readonly searchIndexService: SearchIndexService,
    private readonly smartRelocationService: SmartRelocationService,
  ) {}

  async getJobById(id: string) {
    const job = await this.jobsRepository.findById(id);
    if (!job) {
      throw new NotFoundException(`Job with ID ${id} not found`);
    }
    return Result.ok(job);
  }

  async listJobs(
    page: number = 1,
    limit: number = 20,
    query?: string,
    city?: string,
    companyId?: string,
  ) {
    if (query && query.trim().length > 0) {
      const results = await this.searchIndexService.searchJobs(query, city, limit);
      return createPaginatedResponse(results, results.length, 1, limit, 'Search results retrieved');
    }

    const skip = (page - 1) * limit;
    const { data, total } = await this.jobsRepository.findPaginated(skip, limit, city, companyId);
    return createPaginatedResponse(data, total, page, limit, 'Jobs list retrieved successfully');
  }

  async createJob(dto: {
    title: string;
    companyId: string;
    city: string;
    locality: string;
    salaryMin?: number;
    salaryMax?: number;
    type?: string;
    experience?: string;
    description: string;
    applyUrl?: string;
  }) {
    const created = await this.jobsRepository.create(dto);
    return Result.ok(created);
  }

  async getSmartRelocationPackage(jobId: string) {
    const packageData = await this.smartRelocationService.getRelocationPackageForJob(jobId);
    if (!packageData) {
      throw new NotFoundException(`Job with ID ${jobId} not found`);
    }
    return Result.ok(packageData);
  }
}
