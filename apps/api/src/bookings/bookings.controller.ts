import { Controller, Get, Post, Param, Query, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BookingsService } from './bookings.service';
import { PermissionGuard } from '../common/permission.guard';

@ApiTags('Bookings & Reservations')
@Controller('bookings')
@UseGuards(PermissionGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get('my-bookings')
  @ApiOperation({ summary: 'Get current user booking history' })
  async getMyBookings(@Query('userId') userId: string = 'demo-user-id') {
    const result = await this.bookingsService.getUserBookings(userId);
    return {
      success: true,
      data: result.value,
      message: 'User bookings retrieved successfully',
    };
  }

  @Get('owner-dashboard')
  @ApiOperation({ summary: 'Get property owner revenue, occupancy, and booking stats' })
  async getOwnerDashboard(@Query('ownerId') ownerId: string = 'demo-owner-id') {
    const result = await this.bookingsService.getOwnerDashboardStats(ownerId);
    return {
      success: true,
      data: result.value,
      message: 'Owner dashboard stats retrieved successfully',
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get booking details by ID' })
  async getBooking(@Param('id') id: string) {
    const result = await this.bookingsService.getBookingById(id);
    return {
      success: true,
      data: result.value,
      message: 'Booking details retrieved',
    };
  }

  @Post()
  @ApiOperation({ summary: 'Create & confirm room reservation' })
  async createBooking(
    @Body()
    dto: {
      propertyId: string;
      userId: string;
      moveInDate: string;
      durationMonths?: number;
    },
  ) {
    const result = await this.bookingsService.createBooking(dto);
    return {
      success: true,
      data: result.value,
      message: 'Reservation confirmed & invoice generated',
    };
  }
}
