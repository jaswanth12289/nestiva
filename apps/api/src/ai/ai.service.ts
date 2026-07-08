import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RecommendationPipeline } from '../properties/recommendation-engine';
import { Result } from '@nestiva/shared';

export interface AiChatPromptDto {
  message: string;
  userId?: string;
  conversationId?: string;
}

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly recommendationPipeline: RecommendationPipeline,
  ) {}

  async generateChatResponse(dto: AiChatPromptDto) {
    const userId = dto.userId || 'demo-user-id';

    // 1. Hydrate User Context (Target City, Office Locality, Budget, Persona)
    const user = await this.prisma.user.findFirst({
      where: { OR: [{ clerkId: userId }, { id: userId }] },
      include: { preferences: true, journey: { include: { steps: true } } },
    });

    const targetCity = user?.preferences?.targetCity || 'Hyderabad';
    const officeLocation = user?.preferences?.officeLocation || 'HITEC City';
    const monthlyBudget = user?.preferences?.monthlyBudget || 20000;
    const persona = user?.preferences?.primaryPersona || 'SOFTWARE_EMPLOYEE';

    // 2. Fetch Matching Properties in Destination City
    const properties = await this.prisma.property.findMany({
      where: { city: { name: { equals: targetCity, mode: 'insensitive' } } },
      take: 3,
      include: { images: true },
      orderBy: { price: 'asc' },
    });

    const enrichedCards = properties.map((p) => {
      const { percentage } = this.recommendationPipeline.calculateMatchScore(
        { id: p.id, price: p.price, rating: p.rating, reviewsCount: p.reviewsCount },
        { targetBudget: monthlyBudget, persona },
      );
      return {
        id: p.id,
        title: p.title,
        type: p.type,
        price: p.price,
        locality: p.locality,
        rating: p.rating,
        matchScore: percentage,
        image: p.images[0]?.url || 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80',
        distance: `Near ${officeLocation}`,
      };
    });

    // 3. Formulate Context-Aware AI Response
    const promptText = dto.message.toLowerCase();
    let aiResponseText = `I analyzed your query for ${targetCity} around ${officeLocation}. `;

    if (promptText.includes('pg') || promptText.includes('stay') || promptText.includes('rent') || promptText.includes('find')) {
      aiResponseText += `Based on your ${persona.replace('_', ' ')} persona and ₹${monthlyBudget.toLocaleString('en-IN')} budget, I found 3 highly compatible stays within a 15-minute commute of ${officeLocation}:`;
    } else if (promptText.includes('budget') || promptText.includes('cost')) {
      aiResponseText += `In ${targetCity} (${officeLocation}), average rent is ₹12,500, food mess is ₹6,000, and metro commute is ₹2,500. Total estimated monthly cost: ₹21,000.`;
    } else {
      aiResponseText += `As your Relocation Guide, I recommend locking your stay early in ${officeLocation} to minimize daily commute times. Here are top verified properties matching your preferences:`;
    }

    return Result.ok({
      conversationId: dto.conversationId || `conv_${Date.now()}`,
      userMessage: dto.message,
      aiResponse: {
        text: aiResponseText,
        recommendationCards: enrichedCards,
        contextUsed: {
          targetCity,
          officeLocation,
          monthlyBudget,
          persona,
        },
      },
      timestamp: new Date().toISOString(),
    });
  }

  async summarizePropertyReviews(propertyId: string) {
    const property = await this.prisma.property.findUnique({
      where: { id: propertyId },
    });

    if (!property) {
      return Result.fail(new Error(`Property ${propertyId} not found`));
    }

    return Result.ok({
      propertyId,
      summary: `Verified tenants praise ${property.title} for its high-speed WiFi, 3x daily meal quality, and 5-minute walk to Metro. Ideal for software professionals working near ${property.locality}.`,
      sentiment: 'POSITIVE',
      keyHighlights: ['Clean Housekeeping', '3x Meal Quality', 'Metro Proximity', 'Quiet Environment'],
    });
  }

  async compareCities(cityA: string, cityB: string) {
    return Result.ok({
      cityA: { name: cityA, costIndex: 1.0, avgRent: 12500, metroConnectivity: 'EXCELLENT', techHub: 'HITEC City' },
      cityB: { name: cityB, costIndex: 1.25, avgRent: 16500, metroConnectivity: 'GOOD', techHub: 'Outer Ring Road' },
      verdict: `${cityA} offers ~20% lower living costs than ${cityB} while providing equal tech job opportunities.`,
    });
  }
}
