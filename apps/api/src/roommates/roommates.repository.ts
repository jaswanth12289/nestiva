import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RoommatesRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: string) {
    return this.prisma.roommateProfile.findUnique({
      where: { userId },
      include: { user: { select: { id: true, firstName: true, lastName: true, avatar: true } } },
    });
  }

  async findCandidates(city: string, currentUserId?: string, limit: number = 20) {
    return this.prisma.roommateProfile.findMany({
      where: {
        city: { equals: city, mode: 'insensitive' },
        ...(currentUserId ? { userId: { not: currentUserId } } : {}),
      },
      take: limit,
      include: { user: { select: { id: true, firstName: true, lastName: true, avatar: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createRequest(senderId: string, receiverId: string, message?: string) {
    return this.prisma.roommateRequest.upsert({
      where: { senderId_receiverId: { senderId, receiverId } },
      update: { status: 'PENDING', message },
      create: { senderId, receiverId, message, status: 'PENDING' },
    });
  }

  async updateRequestStatus(requestId: string, status: 'ACCEPTED' | 'REJECTED') {
    return this.prisma.roommateRequest.update({
      where: { id: requestId },
      data: { status },
    });
  }
}
