import { Controller, Get, Post, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PropertiesService } from './properties.service';
import { PermissionGuard, RequirePermission } from '../common/permission.guard';
import { PERMISSIONS } from '@nestiva/shared';

@ApiTags('Properties Directory & Recommendation Engine')
@Controller('properties')
@UseGuards(PermissionGuard)
export class PropertiesController {
  constructor(private readonly propertiesService: PropertiesService) {}

  @Get()
  @ApiOperation({ summary: 'List and search properties with match score ranking & pagination' })
  async listProperties(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
    @Query('cityId') cityId?: string,
    @Query('type') type?: string,
    @Query('gender') gender?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('targetBudget') targetBudget?: number,
  ) {
    return this.propertiesService.listProperties(
      Number(page),
      Number(limit),
      cityId,
      type,
      gender,
      minPrice ? Number(minPrice) : undefined,
      maxPrice ? Number(maxPrice) : undefined,
      { targetBudget: targetBudget ? Number(targetBudget) : undefined },
    );
  }

  @Get('compare')
  @ApiOperation({ summary: 'Compare multiple properties side-by-side (?ids=id1,id2,id3)' })
  async compareProperties(@Query('ids') idsString: string) {
    const ids = (idsString || '').split(',').filter(Boolean);
    const result = await this.propertiesService.compareProperties(ids);
    return {
      success: true,
      data: result.value,
      message: 'Properties comparison retrieved',
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get property details by ID' })
  async getProperty(@Param('id') id: string) {
    const result = await this.propertiesService.getPropertyById(id);
    return {
      success: true,
      data: result.value,
      message: 'Property details retrieved successfully',
    };
  }

  @Post()
  @RequirePermission(PERMISSIONS.PROPERTY_CREATE)
  @ApiOperation({ summary: 'Create property listing (Requires PROPERTY_CREATE permission)' })
  async createProperty(
    @Body()
    dto: {
      title: string;
      type?: string;
      gender?: string;
      price: number;
      deposit: number;
      cityId: string;
      locality: string;
      address: string;
      latitude?: number;
      longitude?: number;
      ownerId?: string;
    },
  ) {
    const result = await this.propertiesService.createProperty(dto);
    return {
      success: true,
      data: result.value,
      message: 'Property listing created successfully',
    };
  }
}
