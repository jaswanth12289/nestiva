import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PropertiesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.property.findUnique({
      where: { id },
      include: {
        city: true,
        images: true,
        amenities: { include: { amenity: true } },
        owner: { select: { id: true, firstName: true, lastName: true, avatar: true } },
      },
    });
  }

  async findManyByIds(ids: string[]) {
    return this.prisma.property.findMany({
      where: { id: { in: ids } },
      include: {
        city: true,
        images: true,
        amenities: { include: { amenity: true } },
      },
    });
  }

  async findPaginated(
    skip: number,
    take: number,
    cityId?: string,
    type?: string,
    gender?: string,
    minPrice?: number,
    maxPrice?: number,
  ) {
    const where: any = {};
    if (cityId) where.cityId = cityId;
    if (type) where.type = type;
    if (gender) where.gender = gender;
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }

    const [data, total] = await Promise.all([
      this.prisma.property.findMany({
        where,
        skip,
        take,
        include: {
          city: true,
          images: true,
          amenities: { include: { amenity: true } },
        },
        orderBy: { price: 'asc' },
      }),
      this.prisma.property.count({ where }),
    ]);

    return { data, total };
  }

  async create(data: {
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
    return this.prisma.property.create({
      data,
      include: { city: true, images: true, amenities: true },
    });
  }
}
