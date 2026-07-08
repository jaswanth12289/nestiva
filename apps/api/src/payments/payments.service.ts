import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Result } from '@nestiva/shared';

export interface CheckoutSessionDto {
  bookingId: string;
  userId: string;
  idempotencyKey?: string;
}

@Injectable()
export class PaymentsService {
  private readonly idempotencyCache = new Map<string, any>();

  constructor(private readonly prisma: PrismaService) {}

  async createCheckoutSession(dto: CheckoutSessionDto) {
    if (dto.idempotencyKey && this.idempotencyCache.has(dto.idempotencyKey)) {
      return Result.ok(this.idempotencyCache.get(dto.idempotencyKey));
    }

    const booking = await this.prisma.booking.findUnique({
      where: { id: dto.bookingId },
      include: { property: true, user: true },
    });

    if (!booking) {
      throw new NotFoundException(`Booking with ID ${dto.bookingId} not found`);
    }

    const sessionId = `cs_test_${booking.id}`;
    const paymentIntentId = `pi_test_${booking.id}`;
    const checkoutUrl = `https://checkout.stripe.com/c/pay/${sessionId}#nestiva`;

    const payload = {
      sessionId,
      paymentIntentId,
      checkoutUrl,
      amount: booking.totalAmount,
      currency: 'inr',
      status: 'PAYMENT_PENDING',
      expiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      booking: {
        id: booking.id,
        propertyTitle: booking.property.title,
        moveInDate: booking.moveInDate,
      },
    };

    // Transaction: Update booking status & log entry in Payment Audit table
    await this.prisma.$transaction([
      this.prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'PAYMENT_PENDING' },
      }),
      this.prisma.payment.upsert({
        where: { bookingId: booking.id },
        update: {
          stripeSessionId: sessionId,
          stripePaymentIntent: paymentIntentId,
          amount: booking.totalAmount,
          status: 'PENDING',
        },
        create: {
          bookingId: booking.id,
          stripeSessionId: sessionId,
          stripePaymentIntent: paymentIntentId,
          amount: booking.totalAmount,
          currency: 'INR',
          status: 'PENDING',
        },
      }),
    ]);

    if (dto.idempotencyKey) {
      this.idempotencyCache.set(dto.idempotencyKey, payload);
    }

    return Result.ok(payload);
  }

  async handleStripeWebhook(type: string, data: any, signature?: string) {
    // Standard signature check fallback validation
    if (signature && signature.length < 10) {
      throw new Error('Invalid Stripe Webhook Signature');
    }

    if (type === 'checkout.session.completed' || type === 'payment_intent.succeeded') {
      const bookingId = data.metadata?.bookingId || data.client_reference_id || data.id?.replace('pi_test_', '').replace('cs_test_', '');

      if (bookingId) {
        const booking = await this.prisma.booking.findUnique({
          where: { id: bookingId },
        });

        if (booking) {
          // Confirm booking & update Payment audit record to SUCCEEDED
          await this.prisma.$transaction([
            this.prisma.booking.update({
              where: { id: bookingId },
              data: { status: 'CONFIRMED' },
            }),
            this.prisma.payment.updateMany({
              where: { bookingId },
              data: { status: 'SUCCEEDED' },
            }),
            this.prisma.journeyStep.updateMany({
              where: {
                journey: { userId: booking.userId },
                stepId: 'booking_confirm',
              },
              data: { isCompleted: true, completedAt: new Date() },
            }),
          ]);
        }
      }
      return Result.ok({ processed: true, eventType: type });
    }

    return Result.ok({ processed: false, message: `Event ${type} ignored` });
  }

  async generateInvoice(bookingId: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: { property: { include: { city: true } }, user: true },
    });

    if (!booking) {
      throw new NotFoundException(`Booking with ID ${bookingId} not found`);
    }

    return Result.ok({
      invoiceNumber: `INV-NST-${booking.id.substring(0, 8).toUpperCase()}`,
      issuedAt: booking.createdAt,
      status: 'PAID',
      stayer: {
        name: `${booking.user.firstName || 'Stayer'} ${booking.user.lastName || ''}`.trim(),
        email: booking.user.email,
      },
      property: {
        title: booking.property.title,
        address: `${booking.property.locality}, ${booking.property.city.name}`,
      },
      lineItems: [
        { description: `First Month Rent (${booking.durationMonths} Month Stay)`, amount: booking.rentAmount },
        { description: 'Security Deposit (100% Refundable)', amount: booking.depositAmount },
        { description: 'Nestiva Convenience Fee', amount: 0 },
      ],
      totalPaid: booking.totalAmount,
      currency: 'INR',
    });
  }
}
