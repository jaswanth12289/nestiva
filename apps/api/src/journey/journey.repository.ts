import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RELOCATION_JOURNEY_STEPS } from '@nestiva/shared';

@Injectable()
export class JourneyRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByUserId(userId: string) {
    return this.prisma.relocationJourney.findUnique({
      where: { userId },
      include: { steps: { orderBy: { order: 'asc' } } },
    });
  }

  async createForUser(userId: string, targetCity: string = 'Hyderabad') {
    return this.prisma.relocationJourney.create({
      data: {
        userId,
        targetCity,
        steps: {
          create: RELOCATION_JOURNEY_STEPS.map((step) => ({
            stepId: step.id,
            title: step.title,
            subtitle: step.subtitle,
            order: step.order,
            isCompleted: step.id === 'city_select',
            completedAt: step.id === 'city_select' ? new Date() : null,
          })),
        },
      },
      include: { steps: { orderBy: { order: 'asc' } } },
    });
  }

  async updateStep(journeyId: string, stepId: string, isCompleted: boolean) {
    return this.prisma.journeyStep.update({
      where: {
        journeyId_stepId: {
          journeyId,
          stepId,
        },
      },
      data: {
        isCompleted,
        completedAt: isCompleted ? new Date() : null,
      },
    });
  }

  async markJourneyComplete(journeyId: string) {
    return this.prisma.relocationJourney.update({
      where: { id: journeyId },
      data: { isCompleted: true },
    });
  }
}
