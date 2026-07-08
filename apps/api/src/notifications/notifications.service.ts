import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { NotificationsRepository } from './notifications.repository';
import { BookingCompletedEvent, JourneyStepUpdatedEvent, Result } from '@nestiva/shared';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(private readonly notificationsRepository: NotificationsRepository) {}

  async getUserNotifications(userId: string) {
    const notifications = await this.notificationsRepository.findByUserId(userId);
    return Result.ok(notifications);
  }

  async markNotificationRead(id: string) {
    const updated = await this.notificationsRepository.markAsRead(id);
    return Result.ok(updated);
  }

  async markAllRead(userId: string) {
    await this.notificationsRepository.markAllAsRead(userId);
    return Result.ok({ success: true });
  }

  // Event Listener for Booking Completed
  @OnEvent('booking.completed')
  async handleBookingCompleted(event: BookingCompletedEvent) {
    this.logger.log(`[Event: booking.completed] Dispatching notifications for user ${event.userId}`);

    // 1. In-App Notification Record
    await this.notificationsRepository.create({
      userId: event.userId,
      title: 'Booking Confirmed 🎉',
      message: `Your stay reservation #${event.bookingId.substring(0, 8)} has been confirmed! Move-in details emailed.`,
      type: 'BOOKING',
    });

    // 2. Mock Resend Email Contract
    this.logger.log(`📧 [Resend Contract] Sending confirmation email to user ${event.userId}`);

    // 3. Mock FCM Push Notification Contract
    this.logger.log(`📲 [FCM Contract] Sending push notification to user ${event.userId}`);
  }

  // Event Listener for Journey Step Updated
  @OnEvent('journey.step_updated')
  async handleJourneyStepUpdated(event: JourneyStepUpdatedEvent) {
    this.logger.log(`[Event: journey.step_updated] User ${event.userId} completed step ${event.stepId}`);

    if (event.isCompleted) {
      await this.notificationsRepository.create({
        userId: event.userId,
        title: 'Relocation Progress Updated',
        message: `Great job! You have completed step ${event.stepId} in your Relocation Journey.`,
        type: 'JOURNEY',
      });
    }
  }
}
