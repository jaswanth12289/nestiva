import { Controller, Get, Post, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CompaniesService } from './companies.service';
import { PermissionGuard, RequirePermission } from '../common/permission.guard';
import { PERMISSIONS } from '@nestiva/shared';

@ApiTags('Companies Directory')
@Controller('companies')
@UseGuards(PermissionGuard)
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Get()
  @ApiOperation({ summary: 'List and search companies with pagination' })
  async listCompanies(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Query('q') query?: string,
    @Query('cityId') cityId?: string,
  ) {
    return this.companiesService.listCompanies(Number(page), Number(limit), query, cityId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get company details by ID' })
  async getCompany(@Param('id') id: string) {
    const result = await this.companiesService.getCompanyById(id);
    return {
      success: true,
      data: result.value,
      message: 'Company details retrieved successfully',
    };
  }

  @Post()
  @RequirePermission(PERMISSIONS.COMPANY_CREATE)
  @ApiOperation({ summary: 'Create a new company profile (Requires COMPANY_CREATE permission)' })
  async createCompany(
    @Body()
    dto: {
      name: string;
      cityId: string;
      locality: string;
      address: string;
      logoUrl?: string;
      website?: string;
      latitude?: number;
      longitude?: number;
    },
  ) {
    const result = await this.companiesService.createCompany(dto);
    return {
      success: true,
      data: result.value,
      message: 'Company profile created successfully',
    };
  }
}
