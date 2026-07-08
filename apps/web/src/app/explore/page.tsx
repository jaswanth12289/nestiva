'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, ArrowRight } from 'lucide-react';
import { MOCK_CITIES } from '@nestiva/shared';

export default function ExplorePage() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8">
      <div>
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
          City Explorer
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight mt-2">
          Discover Destination Cities
        </h1>
        <p className="text-muted text-sm mt-1">
          Compare cost of living, top companies, PGs, and transport connectivity across major Indian hubs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_CITIES.map((city) => (
          <div key={city.id} className="luxury-card p-6 flex flex-col justify-between space-y-4">
            <div className="relative h-48 w-full rounded-2xl overflow-hidden">
              <Image src={city.bg} alt={city.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-black/30" />
              <div className="absolute bottom-4 left-4 text-white">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-black/60 px-2 py-0.5 rounded-full">
                  {city.state}
                </span>
                <h2 className="text-2xl font-bold">{city.name}</h2>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div>
                <span className="font-semibold text-foreground">Popular Locality:</span>{' '}
                <span className="text-muted">{city.popularArea}</span>
              </div>
              <span className="text-xs font-bold text-accent">{city.count}</span>
            </div>

            <button className="w-full py-2.5 rounded-full bg-foreground text-background font-semibold text-xs hover:bg-accent hover:text-white transition-all flex items-center justify-center gap-2">
              <span>Explore Stays & Jobs in {city.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
