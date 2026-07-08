import { Injectable, NotFoundException } from '@nestjs/common';
import { CompaniesRepository } from './companies.repository';
import { SearchIndexService } from '../common/search-index.service';
import { Result, createPaginatedResponse } from '@nestiva/shared';

@Injectable()
export class CompaniesService {
  constructor(
    private readonly companiesRepository: CompaniesRepository,
    private readonly searchIndexService: SearchIndexService,
  ) {}

  async getCompanyById(id: string) {
    const company = await this.companiesRepository.findById(id);
    if (!company) {
      throw new NotFoundException(`Company with ID ${id} not found`);
    }
    return Result.ok(company);
  }

  async listCompanies(page: number = 1, limit: number = 20, query?: string, cityId?: string) {
    if (query && query.trim().length > 0) {
      const results = await this.searchIndexService.searchCompanies(query, cityId, limit);
      return createPaginatedResponse(results, results.length, 1, limit, 'Search results retrieved');
    }

    const skip = (page - 1) * limit;
    const { data, total } = await this.companiesRepository.findPaginated(skip, limit, cityId);
    return createPaginatedResponse(data, total, page, limit, 'Companies list retrieved successfully');
  }

  async createCompany(dto: {
    name: string;
    cityId: string;
    locality: string;
    address: string;
    logoUrl?: string;
    website?: string;
    latitude?: number;
    longitude?: number;
  }) {
    const created = await this.companiesRepository.create(dto);
    return Result.ok(created);
  }
}
