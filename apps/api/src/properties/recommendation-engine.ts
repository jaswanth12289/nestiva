import { Injectable } from '@nestjs/common';

export interface PropertyCandidate {
  id: string;
  price: number;
  rating: number;
  reviewsCount: number;
  latitude?: number | null;
  longitude?: number | null;
  amenities?: string[];
}

export interface RecommendationWeightsConfig {
  budget: number;
  distance: number;
  commute: number;
  amenities: number;
  popularity: number;
}

export const DEFAULT_WEIGHTS: RecommendationWeightsConfig = {
  budget: 0.20,
  distance: 0.18,
  commute: 0.15,
  amenities: 0.15,
  popularity: 0.32,
};

export const PERSONA_WEIGHTS: Record<string, RecommendationWeightsConfig> = {
  STUDENT: { budget: 0.40, distance: 0.15, commute: 0.15, amenities: 0.10, popularity: 0.20 },
  FRESHER: { budget: 0.35, distance: 0.20, commute: 0.15, amenities: 0.10, popularity: 0.20 },
  SOFTWARE_EMPLOYEE: { budget: 0.15, distance: 0.25, commute: 0.25, amenities: 0.15, popularity: 0.20 },
  WORKING_PROFESSIONAL: { budget: 0.15, distance: 0.25, commute: 0.25, amenities: 0.15, popularity: 0.20 },
};

export interface UserContext {
  targetBudget?: number;
  officeLat?: number;
  officeLng?: number;
  desiredAmenities?: string[];
  persona?: string;
  customWeights?: Partial<RecommendationWeightsConfig>;
}

@Injectable()
export class RecommendationPipeline {
  public calculateMatchScore(candidate: PropertyCandidate, context: UserContext = {}): { score: number; percentage: number } {
    // Determine weights based on persona or custom override
    const baseWeights = (context.persona && PERSONA_WEIGHTS[context.persona]) || DEFAULT_WEIGHTS;
    const weights: RecommendationWeightsConfig = {
      ...baseWeights,
      ...(context.customWeights || {}),
    };

    // Calculate individual score strategies
    const budgetScore = this.scoreBudget(candidate.price, context.targetBudget);
    const distanceScore = this.scoreDistance(candidate.latitude, candidate.longitude, context.officeLat, context.officeLng);
    const commuteScore = 0.9;
    const amenitiesScore = this.scoreAmenities(candidate.amenities, context.desiredAmenities);
    const popularityScore = this.scorePopularity(candidate.rating, candidate.reviewsCount);

    // Weighted composite calculation
    const weightedSum =
      budgetScore * weights.budget +
      distanceScore * weights.distance +
      commuteScore * weights.commute +
      amenitiesScore * weights.amenities +
      popularityScore * weights.popularity;

    const totalWeight = weights.budget + weights.distance + weights.commute + weights.amenities + weights.popularity;
    const finalScore = Number((weightedSum / totalWeight).toFixed(2));
    const percentage = Math.round(finalScore * 100);

    return { score: finalScore, percentage };
  }

  private scoreBudget(price: number, targetBudget?: number): number {
    if (!targetBudget) return 0.85;
    const diff = Math.abs(price - targetBudget);
    const ratio = diff / targetBudget;
    return Math.max(0.1, 1.0 - ratio);
  }

  private scoreDistance(candLat?: number | null, candLng?: number | null, offLat?: number, offLng?: number): number {
    if (!offLat || !offLng || !candLat || !candLng) return 0.8;
    const dLat = Math.abs(candLat - offLat);
    const dLng = Math.abs(candLng - offLng);
    const approxDistKm = (dLat + dLng) * 111;
    if (approxDistKm <= 2) return 1.0;
    if (approxDistKm <= 5) return 0.85;
    if (approxDistKm <= 10) return 0.65;
    return 0.4;
  }

  private scoreAmenities(candAmenities?: string[], desiredAmenities?: string[]): number {
    if (!desiredAmenities || desiredAmenities.length === 0) return 0.85;
    const candSet = new Set(candAmenities || []);
    const matchCount = desiredAmenities.filter((a) => candSet.has(a)).length;
    return matchCount / desiredAmenities.length;
  }

  private scorePopularity(rating: number, reviewsCount: number): number {
    const ratingScore = rating / 5.0;
    const reviewsBonus = Math.min(1.0, reviewsCount / 100);
    return ratingScore * 0.7 + reviewsBonus * 0.3;
  }
}
