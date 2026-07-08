import { Controller, Get, Patch, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { PermissionGuard } from '../common/permission.guard';

@ApiTags('In-App Notifications Center')
@Controller('notifications')
@UseGuards(PermissionGuard)
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  @ApiOperation({ summary: 'Get user notifications' })
  async getNotifications(@Query('userId') userId: string = 'demo-user-id') {
    const result = await this.notificationsService.getUserNotifications(userId);
    return {
      success: true,
      data: result.value,
      message: 'Notifications retrieved successfully',
    };
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Mark notification as read' })
  async markRead(@Param('id') id: string) {
    const result = await this.notificationsService.markNotificationRead(id);
    return {
      success: true,
      data: result.value,
      message: 'Notification marked as read',
    };
  }

  @Patch('read-all')
  @ApiOperation({ summary: 'Mark all user notifications as read' })
  async markAllRead(@Query('userId') userId: string = 'demo-user-id') {
    const result = await this.notificationsService.markAllRead(userId);
    return {
      success: true,
      data: result.value,
      message: 'All notifications marked as read',
    };
  }
}
