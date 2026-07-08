import { Module } from '@nestjs/common';
import { RoommatesService } from './roommates.service';
import { RoommatesController } from './roommates.controller';
import { RoommatesRepository } from './roommates.repository';
import { JourneyModule } from '../journey/journey.module';

@Module({
  imports: [JourneyModule],
  providers: [RoommatesService, RoommatesRepository],
  controllers: [RoommatesController],
  exports: [RoommatesService, RoommatesRepository],
})
export class RoommatesModule {}
