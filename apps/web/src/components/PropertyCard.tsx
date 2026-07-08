'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, MapPin, Star, Sparkles } from 'lucide-react';
import { useFavoritesStore } from '@/stores/favoritesStore';

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    type: string;
    gender: string;
    city: string;
    locality: string;
    price: number;
    deposit: number;
    rating: number;
    reviewsCount: number;
    image: string;
    matchScore: number;
    distance: string;
    amenities: string[];
  };
}

export function PropertyCard({ property }: PropertyCardProps) {
  const { toggleProperty, isPropertySaved } = useFavoritesStore();
  const isSaved = isPropertySaved(property.id);

  return (
    <div className="luxury-card group overflow-hidden flex flex-col justify-between">
      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-secondary">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <span className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white rounded-full">
            {property.type}
          </span>
          <span className="px-3 py-1 text-[11px] font-bold bg-emerald-500/90 backdrop-blur-md text-white rounded-full flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            {property.matchScore}% Match
          </span>
        </div>

        {/* Save Button */}
        <button
          onClick={() => toggleProperty(property.id)}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-all z-10"
          aria-label="Save Property"
        >
          <Heart
            className={`w-4 h-4 transition-all ${
              isSaved ? 'fill-rose-500 text-rose-500 scale-110' : 'text-white'
            }`}
          />
        </button>

        {/* Distance Banner */}
        <div className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-2xl bg-black/50 backdrop-blur-md text-white text-xs font-medium flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-accent" />
          <span className="truncate">{property.distance}</span>
        </div>
      </div>

      {/* Details Body */}
      <div className="p-5 flex flex-col justify-between flex-grow">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <h3 className="font-bold text-base tracking-tight text-foreground line-clamp-1 group-hover:text-accent transition-colors">
              {property.title}
            </h3>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-500 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{property.rating}</span>
            </div>
          </div>

          <p className="text-xs text-muted">
            {property.locality}, {property.city} • {property.gender}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {property.amenities.slice(0, 3).map((amenity, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 text-[11px] font-medium bg-surface-secondary text-muted rounded-full"
              >
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-border">
          <div>
            <span className="text-lg font-black text-foreground">
              ₹{property.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-muted font-normal"> / month</span>
          </div>

          <Link
            href={`/properties/${property.id}`}
            className="px-4 py-1.5 rounded-full bg-foreground text-background text-xs font-semibold hover:bg-accent hover:text-white transition-all"
          >
            Reserve Stay
          </Link>
        </div>
      </div>
    </div>
  );
}
