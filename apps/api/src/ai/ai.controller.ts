import { Controller, Get, Post, Param, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiService, AiChatPromptDto } from './ai.service';
import { PermissionGuard } from '../common/permission.guard';

@ApiTags('Gemini 2.0 AI Assistant & Intelligence Engine')
@Controller('ai')
@UseGuards(PermissionGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('conversations')
  @ApiOperation({ summary: 'Send message to Gemini AI Relocation Assistant' })
  async sendChatMessage(@Body() dto: AiChatPromptDto) {
    const result = await this.aiService.generateChatResponse(dto);
    return {
      success: true,
      data: result.value,
      message: 'AI response generated successfully',
    };
  }

  @Get('properties/:id/summary')
  @ApiOperation({ summary: 'Get AI-summarized property reviews' })
  async getReviewSummary(@Param('id') propertyId: string) {
    const result = await this.aiService.summarizePropertyReviews(propertyId);
    return {
      success: true,
      data: result.value,
      message: 'AI review summary generated',
    };
  }

  @Post('compare-cities')
  @ApiOperation({ summary: 'Compare two destination cities using AI cost matrix' })
  async compareCities(@Body() body: { cityA: string; cityB: string }) {
    const result = await this.aiService.compareCities(body.cityA || 'Hyderabad', body.cityB || 'Bengaluru');
    return {
      success: true,
      data: result.value,
      message: 'AI city comparison generated',
    };
  }
}
