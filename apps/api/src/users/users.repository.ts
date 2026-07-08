import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserOnboardingDto } from '@nestiva/shared';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByClerkId(clerkId: string) {
    return this.prisma.user.findUnique({
      where: { clerkId },
      include: { preferences: true, userRoles: { include: { role: true } } },
    });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { preferences: true, userRoles: { include: { role: true } } },
    });
  }

  async upsertFromClerk(data: {
    clerkId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    avatar?: string;
  }) {
    return this.prisma.user.upsert({
      where: { clerkId: data.clerkId },
      update: {
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        avatar: data.avatar,
      },
      create: {
        clerkId: data.clerkId,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        avatar: data.avatar,
        preferences: {
          create: {},
        },
      },
      include: { preferences: true },
    });
  }

  async updateOnboarding(clerkId: string, dto: UserOnboardingDto) {
    const user = await this.findByClerkId(clerkId);
    if (!user) return null;

    // Update user preferences & set onboarded flag
    await this.prisma.userPreferences.upsert({
      where: { userId: user.id },
      update: {
        primaryPersona: dto.persona,
        targetCity: dto.targetCity,
        monthlyBudget: dto.monthlyBudget,
        officeLocation: dto.officeLocation,
      },
      create: {
        userId: user.id,
        primaryPersona: dto.persona,
        targetCity: dto.targetCity,
        monthlyBudget: dto.monthlyBudget,
        officeLocation: dto.officeLocation,
      },
    });

    return this.prisma.user.update({
      where: { id: user.id },
      data: { isOnboarded: true },
      include: { preferences: true },
    });
  }
}
