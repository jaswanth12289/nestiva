import { Controller, Get, Post, Patch, Body, Query, Headers, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { UserOnboardingDto } from '@nestiva/shared';

@ApiTags('Users & Auth Webhook')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  @ApiOperation({ summary: 'Get current authenticated user profile & preferences' })
  async getProfile(@Query('clerkId') clerkId: string = 'demo-clerk-user') {
    const result = await this.usersService.getProfileByClerkId(clerkId);
    return {
      success: true,
      data: result.value,
      message: 'User profile retrieved successfully',
    };
  }

  @Patch('onboarding')
  @ApiOperation({ summary: 'Complete user onboarding (Persona, Target City, Budget)' })
  async completeOnboarding(
    @Query('clerkId') clerkId: string = 'demo-clerk-user',
    @Body() dto: UserOnboardingDto,
  ) {
    const result = await this.usersService.completeOnboarding(clerkId, dto);
    return {
      success: true,
      data: result.value,
      message: 'Onboarding completed successfully',
    };
  }

  @Post('webhook/clerk')
  @ApiOperation({ summary: 'Clerk Webhook for PostgreSQL User Synchronization' })
  async handleClerkWebhook(@Body() payload: any) {
    const { type, data } = payload;

    if (type === 'user.created' || type === 'user.updated') {
      const email = data.email_addresses?.[0]?.email_address;
      if (!email) {
        throw new BadRequestException('Email missing in webhook data');
      }

      await this.usersService.syncClerkUser({
        clerkId: data.id,
        email,
        firstName: data.first_name,
        lastName: data.last_name,
        avatar: data.image_url,
      });

      return { success: true, message: `Synced user ${data.id}` };
    }

    return { success: true, message: `Ignored event ${type}` };
  }
}
