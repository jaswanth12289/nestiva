import { Controller, Get, Post, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { JobsService } from './jobs.service';
import { PermissionGuard, RequirePermission } from '../common/permission.guard';
import { PERMISSIONS } from '@nestiva/shared';

@ApiTags('Jobs Directory & Relocation Engine')
@Controller('jobs')
@UseGuards(PermissionGuard)
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Get()
  @ApiOperation({ summary: 'List and search jobs with pagination' })
  async listJobs(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Query('q') query?: string,
    @Query('city') city?: string,
    @Query('companyId') companyId?: string,
  ) {
    return this.jobsService.listJobs(Number(page), Number(limit), query, city, companyId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get job details by ID' })
  async getJob(@Param('id') id: string) {
    const result = await this.jobsService.getJobById(id);
    return {
      success: true,
      data: result.value,
      message: 'Job details retrieved successfully',
    };
  }

  @Get(':id/relocation-package')
  @ApiOperation({ summary: 'Get Smart Relocation Package for target job (Nearby Stays, Commute, Budget)' })
  async getRelocationPackage(@Param('id') id: string) {
    const result = await this.jobsService.getSmartRelocationPackage(id);
    return {
      success: true,
      data: result.value,
      message: 'Smart Relocation Package generated successfully',
    };
  }

  @Post()
  @RequirePermission(PERMISSIONS.JOB_CREATE)
  @ApiOperation({ summary: 'Create a new job posting (Requires JOB_CREATE permission)' })
  async createJob(
    @Body()
    dto: {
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
    },
  ) {
    const result = await this.jobsService.createJob(dto);
    return {
      success: true,
      data: result.value,
      message: 'Job posting created successfully',
    };
  }
}
