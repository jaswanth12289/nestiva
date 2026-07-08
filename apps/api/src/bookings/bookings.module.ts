import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { BookingsRepository } from './bookings.repository';
import { JourneyModule } from '../journey/journey.module';

@Module({
  imports: [JourneyModule],
  providers: [BookingsService, BookingsRepository],
  controllers: [BookingsController],
  exports: [BookingsService, BookingsRepository],
})
export class BookingsModule {}
