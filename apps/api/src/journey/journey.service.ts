import { Injectable } from '@nestjs/common';
import { JourneyRepository } from './journey.repository';

@Injectable()
export class JourneyService {
  constructor(private readonly journeyRepository: JourneyRepository) {}

  async getOrCreateUserJourney(userId: string, targetCity: string = 'Hyderabad') {
    let journey = await this.journeyRepository.findByUserId(userId);
    if (!journey) {
      journey = await this.journeyRepository.createForUser(userId, targetCity);
    }
    return journey;
  }

  async updateStepStatus(userId: string, stepId: string, isCompleted: boolean) {
    const journey = await this.getOrCreateUserJourney(userId);

    await this.journeyRepository.updateStep(journey.id, stepId, isCompleted);

    const updatedJourney = await this.journeyRepository.findByUserId(userId);
    const allDone = updatedJourney?.steps.every((s) => s.isCompleted);
    if (allDone && !journey.isCompleted) {
      await this.journeyRepository.markJourneyComplete(journey.id);
    }

    return this.getOrCreateUserJourney(userId);
  }
}
