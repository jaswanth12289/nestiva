import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RoommatesService } from './roommates.service';
import { PermissionGuard } from '../common/permission.guard';

@ApiTags('Roommates Matching & Trust Engine')
@Controller('roommates')
@UseGuards(PermissionGuard)
export class RoommatesController {
  constructor(private readonly roommatesService: RoommatesService) {}

  @Get()
  @ApiOperation({ summary: 'Find roommate candidates ranked by 7-factor compatibility score' })
  async getRoommates(
    @Query('city') city: string = 'Hyderabad',
    @Query('userId') userId?: string,
  ) {
    return this.roommatesService.findMatchingRoommates(city, userId);
  }

  @Post('request')
  @ApiOperation({ summary: 'Send connection request to compatible roommate' })
  async sendRequest(
    @Body() body: { senderId: string; receiverId: string; message?: string },
  ) {
    const result = await this.roommatesService.sendConnectionRequest(
      body.senderId || 'demo-user-id',
      body.receiverId,
      body.message,
    );
    return {
      success: true,
      data: result.value,
      message: 'Roommate connection request sent successfully',
    };
  }
}
