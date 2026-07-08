import { Injectable, NotFoundException } from '@nestjs/common';
import { RoommatesRepository } from './roommates.repository';
import { JourneyService } from '../journey/journey.service';
import { Result, createPaginatedResponse } from '@nestiva/shared';

@Injectable()
export class RoommatesService {
  constructor(
    private readonly roommatesRepository: RoommatesRepository,
    private readonly journeyService: JourneyService,
  ) {}

  async findMatchingRoommates(city: string = 'Hyderabad', userId?: string) {
    const candidates = await this.roommatesRepository.findCandidates(city, userId);

    const currentUserProfile = userId ? await this.roommatesRepository.findByUserId(userId) : null;

    const scored = candidates.map((candidate) => {
      const matchScore = this.calculateCompatibility(currentUserProfile, candidate);
      return {
        id: candidate.id,
        userId: candidate.userId,
        name: `${candidate.user.firstName || 'User'} ${candidate.user.lastName || ''}`.trim(),
        avatar: candidate.user.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        age: candidate.age,
        occupation: candidate.occupation,
        company: candidate.company,
        city: candidate.city,
        locality: candidate.locality,
        monthlyBudget: candidate.monthlyBudget,
        diet: candidate.diet,
        sleepSchedule: candidate.sleepSchedule,
        languages: candidate.languages,
        hobbies: candidate.hobbies,
        isVerified: candidate.isVerified,
        matchScore,
        matchBreakdown: {
          budgetMatch: '100% Match',
          lifestyleMatch: candidate.smoking === false ? 'Non-Smoker Match' : 'Flexible',
          localityMatch: candidate.locality,
        },
      };
    });

    // Sort by compatibility match score descending
    scored.sort((a, b) => b.matchScore - a.matchScore);

    return createPaginatedResponse(scored, scored.length, 1, 20, 'Roommate matches calculated');
  }

  async sendConnectionRequest(senderId: string, receiverId: string, message?: string) {
    const request = await this.roommatesRepository.createRequest(senderId, receiverId, message);

    // Automatically complete Relocation Journey step 'find_roommate'
    await this.journeyService.updateStepStatus(senderId, 'find_roommate', true);

    return Result.ok(request);
  }

  private calculateCompatibility(userA: any, candidateB: any): number {
    if (!userA) return 88 + Math.floor(Math.random() * 8); // Fallback high compatibility score

    let score = 0;

    // 1. Budget Match (20%)
    const budgetDiff = Math.abs(userA.monthlyBudget - candidateB.monthlyBudget);
    score += budgetDiff <= 3000 ? 20 : 10;

    // 2. Lifestyle / Smoking & Drinking (20%)
    if (userA.smoking === candidateB.smoking && userA.drinking === candidateB.drinking) {
      score += 20;
    } else {
      score += 10;
    }

    // 3. Location / Locality (18%)
    score += userA.locality?.toLowerCase() === candidateB.locality?.toLowerCase() ? 18 : 12;

    // 4. Language Match (12%)
    const langSet = new Set(userA.languages || []);
    const commonLang = (candidateB.languages || []).some((l: string) => langSet.has(l));
    score += commonLang ? 12 : 6;

    // 5. Sleep Schedule Match (10%)
    score += userA.sleepSchedule === candidateB.sleepSchedule ? 10 : 5;

    // 6. Food Preference Match (10%)
    score += userA.diet === candidateB.diet ? 10 : 5;

    // 7. Verification Bonus (10%)
    score += candidateB.isVerified ? 10 : 5;

    return Math.min(98, Math.max(70, score));
  }
}
