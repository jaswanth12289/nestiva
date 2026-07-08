import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompaniesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.company.findUnique({
      where: { id },
      include: {
        city: true,
        jobs: { orderBy: { createdAt: 'desc' } },
        _count: { select: { jobs: true } },
      },
    });
  }

  async findPaginated(skip: number, take: number, cityId?: string) {
    const where = cityId ? { cityId } : {};
    const [data, total] = await Promise.all([
      this.prisma.company.findMany({
        where,
        skip,
        take,
        include: { city: true, _count: { select: { jobs: true } } },
        orderBy: { name: 'asc' },
      }),
      this.prisma.company.count({ where }),
    ]);

    return { data, total };
  }

  async create(data: {
    name: string;
    cityId: string;
    locality: string;
    address: string;
    logoUrl?: string;
    website?: string;
    latitude?: number;
    longitude?: number;
  }) {
    return this.prisma.company.create({
      data,
      include: { city: true },
    });
  }
}
