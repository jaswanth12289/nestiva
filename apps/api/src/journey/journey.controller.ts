import { Controller, Get, Patch, Param, Body, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { JourneyService } from './journey.service';

@ApiTags('Journey')
@Controller('journey')
export class JourneyController {
  constructor(private readonly journeyService: JourneyService) {}

  @Get()
  @ApiOperation({ summary: "Get user's active Relocation Journey" })
  async getJourney(@Query('userId') userId: string = 'demo-user-id', @Query('targetCity') targetCity?: string) {
    const journey = await this.journeyService.getOrCreateUserJourney(userId, targetCity);
    return {
      success: true,
      data: journey,
      message: 'Relocation journey retrieved successfully',
    };
  }

  @Patch('steps/:stepId')
  @ApiOperation({ summary: 'Update step completion status' })
  async updateStep(
    @Param('stepId') stepId: string,
    @Body() body: { isCompleted: boolean; userId?: string },
  ) {
    const userId = body.userId || 'demo-user-id';
    const journey = await this.journeyService.updateStepStatus(userId, stepId, body.isCompleted);
    return {
      success: true,
      data: journey,
      message: `Journey step ${stepId} updated`,
    };
  }
}
