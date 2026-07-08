'use client';

import React from 'react';
import { PropertyCard } from '@/components/PropertyCard';
import { MOCK_PROPERTIES } from '@nestiva/shared';

export default function PropertiesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8">
      <div>
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
          Accommodation Operating System
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight mt-2">
          Luxury PGs, Hostels & Co-Living Spaces
        </h1>
        <p className="text-muted text-sm mt-1">
          Zero brokerage, 100% verified properties with distance matrix to your workplace.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_PROPERTIES.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}
