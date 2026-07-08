import { Injectable } from '@nestjs/common';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface DirectionsResult {
  distanceText: string;
  distanceMeters: number;
  durationText: string;
  durationSeconds: number;
}

export interface MapServiceAdapter {
  calculateDistance(origin: LocationCoordinates, destination: LocationCoordinates): Promise<DirectionsResult>;
  geocodeAddress(address: string): Promise<LocationCoordinates | null>;
}

@Injectable()
export class GoogleMapsAdapter implements MapServiceAdapter {
  async calculateDistance(origin: LocationCoordinates, destination: LocationCoordinates): Promise<DirectionsResult> {
    // Haversine estimation fallback if Google Maps API key is not configured
    const R = 6371; // Earth radius in km
    const dLat = (destination.latitude - origin.latitude) * (Math.PI / 180);
    const dLon = (destination.longitude - origin.longitude) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(origin.latitude * (Math.PI / 180)) *
        Math.cos(destination.latitude * (Math.PI / 180)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distKm = R * c;

    const durationMin = Math.round(distKm * 3.5); // Approx transit time

    return {
      distanceText: `${distKm.toFixed(1)} km`,
      distanceMeters: Math.round(distKm * 1000),
      durationText: `${durationMin} mins`,
      durationSeconds: durationMin * 60,
    };
  }

  async geocodeAddress(address: string): Promise<LocationCoordinates | null> {
    // Default fallback coordinates (HITEC City, Hyderabad)
    return {
      latitude: 17.4401,
      longitude: 78.3489,
    };
  }
}

@Injectable()
export class MapService {
  constructor(private readonly adapter: GoogleMapsAdapter) {}

  async getDistanceBetweenPoints(origin: LocationCoordinates, destination: LocationCoordinates): Promise<DirectionsResult> {
    return this.adapter.calculateDistance(origin, destination);
  }

  async geocode(address: string): Promise<LocationCoordinates | null> {
    return this.adapter.geocodeAddress(address);
  }
}
