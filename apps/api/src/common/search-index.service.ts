import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SearchIndexService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Abstracted search index lookup — currently executes PostgreSQL full-text search.
   * Can be swapped to Elasticsearch / Meilisearch without touching business logic.
   */
  async searchCompanies(query: string, cityId?: string, limit: number = 20) {
    if (!query.trim()) {
      return this.prisma.company.findMany({
        where: cityId ? { cityId } : undefined,
        take: limit,
        include: { city: true, _count: { select: { jobs: true } } },
        orderBy: { name: 'asc' },
      });
    }

    return this.prisma.company.findMany({
      where: {
        AND: [
          cityId ? { cityId } : {},
          {
            OR: [
              { name: { contains: query, mode: 'insensitive' } },
              { locality: { contains: query, mode: 'insensitive' } },
              { address: { contains: query, mode: 'insensitive' } },
            ],
          },
        ],
      },
      take: limit,
      include: { city: true, _count: { select: { jobs: true } } },
    });
  }

  async searchJobs(query: string, city?: string, limit: number = 20) {
    if (!query.trim()) {
      return this.prisma.job.findMany({
        where: city ? { city: { equals: city, mode: 'insensitive' } } : undefined,
        take: limit,
        include: { company: true },
        orderBy: { createdAt: 'desc' },
      });
    }

    return this.prisma.job.findMany({
      where: {
        AND: [
          city ? { city: { equals: city, mode: 'insensitive' } } : {},
          {
            OR: [
              { title: { contains: query, mode: 'insensitive' } },
              { description: { contains: query, mode: 'insensitive' } },
              { locality: { contains: query, mode: 'insensitive' } },
              { company: { name: { contains: query, mode: 'insensitive' } } },
            ],
          },
        ],
      },
      take: limit,
      include: { company: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
