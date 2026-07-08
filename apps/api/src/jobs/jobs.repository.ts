import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class JobsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.job.findUnique({
      where: { id },
      include: {
        company: { include: { city: true } },
      },
    });
  }

  async findPaginated(skip: number, take: number, city?: string, companyId?: string) {
    const where: any = {};
    if (city) where.city = { equals: city, mode: 'insensitive' };
    if (companyId) where.companyId = companyId;

    const [data, total] = await Promise.all([
      this.prisma.job.findMany({
        where,
        skip,
        take,
        include: { company: true },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.job.count({ where }),
    ]);

    return { data, total };
  }

  async create(data: {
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
    return this.prisma.job.create({
      data,
      include: { company: true },
    });
  }
}
