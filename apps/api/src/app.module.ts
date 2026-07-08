import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { APP_FILTER } from '@nestjs/core';
import { PrismaModule } from './prisma/prisma.module';
import { JourneyModule } from './journey/journey.module';
import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { JobsModule } from './jobs/jobs.module';
import { PropertiesModule } from './properties/properties.module';
import { BookingsModule } from './bookings/bookings.module';
import { PaymentsModule } from './payments/payments.module';
import { NotificationsModule } from './notifications/notifications.module';
import { RoommatesModule } from './roommates/roommates.module';
import { AiModule } from './ai/ai.module';
import { HealthModule } from './health/health.module';
import { RequestLoggerMiddleware } from './common/logger.middleware';
import { FeatureService } from './common/feature.service';
import { DomainExceptionFilter } from './common/domain-exception.filter';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),
    EventEmitterModule.forRoot(),
    PrismaModule,
    UsersModule,
    JourneyModule,
    CompaniesModule,
    JobsModule,
    PropertiesModule,
    BookingsModule,
    PaymentsModule,
    NotificationsModule,
    RoommatesModule,
    AiModule,
    HealthModule,
  ],
  providers: [
    FeatureService,
    {
      provide: APP_FILTER,
      useClass: DomainExceptionFilter,
    },
  ],
  exports: [FeatureService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes('*');
  }
}
