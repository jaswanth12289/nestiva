import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UserOnboardingDto, Result } from '@nestiva/shared';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getProfileByClerkId(clerkId: string) {
    const user = await this.usersRepository.findByClerkId(clerkId);
    if (!user) {
      throw new NotFoundException(`User with Clerk ID ${clerkId} not found`);
    }
    return Result.ok(user);
  }

  async syncClerkUser(data: {
    clerkId: string;
    email: string;
    firstName?: string;
    lastName?: string;
    avatar?: string;
  }) {
    const user = await this.usersRepository.upsertFromClerk(data);
    return Result.ok(user);
  }

  async completeOnboarding(clerkId: string, dto: UserOnboardingDto) {
    const user = await this.usersRepository.updateOnboarding(clerkId, dto);
    if (!user) {
      throw new NotFoundException(`User with Clerk ID ${clerkId} not found for onboarding`);
    }
    return Result.ok(user);
  }
}
