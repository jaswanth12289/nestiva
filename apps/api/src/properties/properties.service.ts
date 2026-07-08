import { Injectable, NotFoundException } from '@nestjs/common';
import { PropertiesRepository } from './properties.repository';
import { RecommendationPipeline, UserContext } from './recommendation-engine';
import { Result, createPaginatedResponse } from '@nestiva/shared';

@Injectable()
export class PropertiesService {
  constructor(
    private readonly propertiesRepository: PropertiesRepository,
    private readonly recommendationPipeline: RecommendationPipeline,
  ) {}

  async getPropertyById(id: string, userContext?: UserContext) {
    const property = await this.propertiesRepository.findById(id);
    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    const { score, percentage } = this.recommendationPipeline.calculateMatchScore(
      {
        id: property.id,
        price: property.price,
        rating: property.rating,
        reviewsCount: property.reviewsCount,
        latitude: property.latitude,
        longitude: property.longitude,
        amenities: property.amenities.map((a) => a.amenity.name),
      },
      userContext || {},
    );

    return Result.ok({
      ...property,
      matchScore: percentage,
    });
  }

  async listProperties(
    page: number = 1,
    limit: number = 20,
    cityId?: string,
    type?: string,
    gender?: string,
    minPrice?: number,
    maxPrice?: number,
    userContext?: UserContext,
  ) {
    const skip = (page - 1) * limit;
    const { data, total } = await this.propertiesRepository.findPaginated(
      skip,
      limit,
      cityId,
      type,
      gender,
      minPrice,
      maxPrice,
    );

    const enriched = data.map((prop) => {
      const { percentage } = this.recommendationPipeline.calculateMatchScore(
        {
          id: prop.id,
          price: prop.price,
          rating: prop.rating,
          reviewsCount: prop.reviewsCount,
          latitude: prop.latitude,
          longitude: prop.longitude,
          amenities: prop.amenities.map((a) => a.amenity.name),
        },
        userContext || {},
      );

      return {
        ...prop,
        matchScore: percentage,
      };
    });

    return createPaginatedResponse(enriched, total, page, limit, 'Properties retrieved successfully');
  }

  async compareProperties(ids: string[]) {
    const properties = await this.propertiesRepository.findManyByIds(ids);
    return Result.ok(properties);
  }

  async createProperty(dto: {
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
  }) {
    const created = await this.propertiesRepository.create(dto);
    return Result.ok(created);
  }
}
