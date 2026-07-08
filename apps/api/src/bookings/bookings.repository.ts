import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BookingsRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.booking.findUnique({
      where: { id },
      include: {
        property: { include: { city: true } },
        user: { select: { id: true, firstName: true, lastName: true, email: true } },
      },
    });
  }

  async findByUserId(userId: string) {
    return this.prisma.booking.findMany({
      where: { userId },
      include: { property: { include: { city: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByOwnerId(ownerId: string) {
    return this.prisma.booking.findMany({
      where: { property: { ownerId } },
      include: {
        property: true,
        user: { select: { id: true, firstName: true, lastName: true, email: true, avatar: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async checkAvailability(propertyId: string, moveInDate: Date) {
    // Check if property has active bookings for the target month
    const count = await this.prisma.booking.count({
      where: {
        propertyId,
        status: 'CONFIRMED',
        moveInDate: {
          gte: new Date(moveInDate.getFullYear(), moveInDate.getMonth(), 1),
          lte: new Date(moveInDate.getFullYear(), moveInDate.getMonth() + 1, 0),
        },
      },
    });
    return count < 5; // Allow up to 5 room slots per stay
  }

  async create(data: {
    propertyId: string;
    userId: string;
    moveInDate: Date;
    durationMonths: number;
    rentAmount: number;
    depositAmount: number;
    totalAmount: number;
    status?: string;
  }) {
    return this.prisma.booking.create({
      data: {
        ...data,
        status: data.status || 'CONFIRMED',
      },
      include: { property: true },
    });
  }
}
