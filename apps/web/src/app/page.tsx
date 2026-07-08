'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, Sparkles, ArrowRight, Building2, MapPin, ShieldCheck, Zap, Heart } from 'lucide-react';
import { RelocationWidget } from '@/components/RelocationWidget';
import { PropertyCard } from '@/components/PropertyCard';
import { useCommandPaletteStore } from '@/stores/commandPaletteStore';
import { MOCK_CITIES, MOCK_COMPANIES, MOCK_PROPERTIES } from '@nestiva/shared';

export default function HomePage() {
  const { open: openCommandPalette } = useCommandPaletteStore();
  const [prompt, setPrompt] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openCommandPalette();
  };

  return (
    <div className="space-y-24 pb-16">
      {/* ─── HERO SECTION ─── */}
      <section className="relative px-6 pt-12 md:pt-20 max-w-6xl mx-auto text-center space-y-8">
        {/* Subtle Pill Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-secondary border border-border text-xs font-semibold text-muted tracking-wide animate-in fade-in slide-in-from-bottom-2 duration-700">
          <Sparkles className="w-3.5 h-3.5 text-accent" />
          <span>Neo-Minimal Luxury Relocation OS</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground font-sans leading-[1.08] max-w-4xl mx-auto">
          Relocate with effortless <span className="text-accent underline decoration-accent/30 underline-offset-8">serenity</span>.
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-muted max-w-2xl mx-auto font-normal leading-relaxed">
          Jobs, luxury PGs, roommate matching, food messes, and budget planning — synchronized into one continuous intelligent journey.
        </p>

        {/* Natural Language Hero Search Input */}
        <form
          onSubmit={handleSearchSubmit}
          className="max-w-2xl mx-auto relative group flex items-center"
        >
          <div className="glass-panel w-full p-2 pl-5 rounded-full flex items-center gap-3 shadow-xl transition-all duration-300 group-hover:border-accent">
            <Search className="w-5 h-5 text-muted" />
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. 'Software engineer job in Hyderabad with PG near HITEC City under ₹12k'"
              className="w-full bg-transparent border-none outline-none text-foreground text-sm md:text-base placeholder:text-muted/70 font-sans"
            />
            <button
              type="submit"
              className="px-6 py-3 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-accent hover:text-white transition-all flex items-center gap-2 shrink-0 shadow-md"
            >
              <span>Explore</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Key Features Pill Bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs font-medium text-muted">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>100% Verified Stays</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-amber-500" />
            <span>AI Match Engine</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-accent" />
            <span>Unified 8-Step Journey</span>
          </div>
        </div>
      </section>

      {/* ─── RELOCATION JOURNEY CENTERPIECE ─── */}
      <section className="px-6 max-w-6xl mx-auto">
        <RelocationWidget />
      </section>

      {/* ─── POPULAR CITIES ─── */}
      <section className="px-6 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Top Destination Cities
            </h2>
            <p className="text-sm text-muted">
              Select a city to discover tech hubs, accommodations & commute networks
            </p>
          </div>
          <Link
            href="/cities"
            className="text-xs font-bold text-accent hover:underline flex items-center gap-1"
          >
            <span>View All Cities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_CITIES.map((city) => (
            <div
              key={city.id}
              className="luxury-card group relative aspect-[3/4] overflow-hidden cursor-pointer"
            >
              <Image
                src={city.bg}
                alt={city.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-bold uppercase tracking-wider text-accent bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                  {city.state}
                </span>
                <h3 className="text-xl font-bold mt-1">{city.name}</h3>
                <p className="text-xs text-white/80">{city.popularArea} • {city.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURED TECH COMPANIES ─── */}
      <section className="px-6 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Top Companies Relocating Talent
            </h2>
            <p className="text-sm text-muted">
              Explore job openings and automatically locate nearby PGs & commute routes
            </p>
          </div>
          <Link
            href="/jobs"
            className="text-xs font-bold text-accent hover:underline flex items-center gap-1"
          >
            <span>Browse Jobs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_COMPANIES.map((company) => (
            <div
              key={company.id}
              className="luxury-card p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl">{company.logo}</span>
                <span className="px-2.5 py-1 text-xs font-bold bg-accent/10 text-accent rounded-full">
                  {company.openJobs} Openings
                </span>
              </div>

              <div className="mt-6">
                <h3 className="font-bold text-base text-foreground">{company.name}</h3>
                <p className="text-xs text-muted mt-0.5">
                  {company.locality}, {company.city}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-medium text-accent">
                <span>View Nearby PGs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── RECOMMENDED LUXURY STAYS ─── */}
      <section className="px-6 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Handpicked Luxury Stays
            </h2>
            <p className="text-sm text-muted">
              Clean, verified, co-living & PGs with zero brokerage and instant booking
            </p>
          </div>
          <Link
            href="/properties"
            className="text-xs font-bold text-accent hover:underline flex items-center gap-1"
          >
            <span>Explore All Stays</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_PROPERTIES.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </div>
  );
}
