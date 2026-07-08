import { Module } from '@nestjs/common';
import { PropertiesService } from './properties.service';
import { PropertiesController } from './properties.controller';
import { PropertiesRepository } from './properties.repository';
import { RecommendationPipeline } from './recommendation-engine';
import { GoogleMapsAdapter, MapService } from '../common/map.service';

@Module({
  providers: [
    PropertiesService,
    PropertiesRepository,
    RecommendationPipeline,
    GoogleMapsAdapter,
    MapService,
  ],
  controllers: [PropertiesController],
  exports: [PropertiesService, PropertiesRepository, RecommendationPipeline, MapService],
})
export class PropertiesModule {}
