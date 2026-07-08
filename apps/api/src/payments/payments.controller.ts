import { Controller, Get, Post, Param, Body, Headers, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PaymentsService, CheckoutSessionDto } from './payments.service';
import { PermissionGuard } from '../common/permission.guard';

@ApiTags('Stripe Payments & Electronic Invoices')
@Controller('payments')
@UseGuards(PermissionGuard)
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('checkout')
  @ApiOperation({ summary: 'Create Stripe Checkout session with Idempotency-Key support' })
  async createCheckout(
    @Headers('idempotency-key') idempotencyKey: string,
    @Body() dto: CheckoutSessionDto,
  ) {
    const result = await this.paymentsService.createCheckoutSession({
      ...dto,
      idempotencyKey: idempotencyKey || dto.idempotencyKey,
    });
    return {
      success: true,
      data: result.value,
      message: 'Stripe Checkout session created successfully',
    };
  }

  @Post('webhook')
  @ApiOperation({ summary: 'Stripe Webhook handler for checkout.session.completed and payment_intent.succeeded' })
  async handleWebhook(@Body() payload: any) {
    const type = payload.type || 'checkout.session.completed';
    const result = await this.paymentsService.handleStripeWebhook(type, payload.data?.object || payload);
    return {
      success: true,
      data: result.value,
      message: 'Stripe Webhook processed',
    };
  }

  @Get('invoices/:bookingId')
  @ApiOperation({ summary: 'Generate electronic PDF invoice payload for booking' })
  async getInvoice(@Param('bookingId') bookingId: string) {
    const result = await this.paymentsService.generateInvoice(bookingId);
    return {
      success: true,
      data: result.value,
      message: 'Invoice payload generated successfully',
    };
  }
}
