'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
  Heart,
  Star,
  MapPin,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Wifi,
  Wind,
  Utensils,
  Car,
  Clock,
  ArrowLeft,
  Share2,
} from 'lucide-react';
import { MOCK_PROPERTIES } from '@nestiva/shared';
import { useFavoritesStore } from '@/stores/favoritesStore';

export default function PropertyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const property = MOCK_PROPERTIES.find((p) => p.id === id) || MOCK_PROPERTIES[0];
  const { toggleProperty, isPropertySaved } = useFavoritesStore();
  const isSaved = isPropertySaved(property.id);

  const [moveInDate, setMoveInDate] = useState('2026-08-01');
  const [duration, setDuration] = useState('6');

  const handleReserveStay = () => {
    router.push(`/bookings/confirm?propertyId=${property.id}&date=${moveInDate}&duration=${duration}`);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8 pb-16 font-sans">
      {/* Top Navigation & Actions Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-foreground transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Stays</span>
        </Link>

        <div className="flex items-center gap-2">
          <button className="p-2.5 rounded-full border border-border text-muted hover:text-foreground hover:bg-surface-secondary transition-all">
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => toggleProperty(property.id)}
            className={`p-2.5 rounded-full border transition-all ${
              isSaved
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-500'
                : 'border-border text-muted hover:text-foreground hover:bg-surface-secondary'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Image Gallery */}
      <div className="relative aspect-[21/9] w-full rounded-3xl overflow-hidden bg-surface-secondary border border-border shadow-lg">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
          <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-black/70 backdrop-blur-md text-white rounded-full">
            {property.type}
          </span>
          <span className="px-3 py-1 text-xs font-bold bg-emerald-500/90 backdrop-blur-md text-white rounded-full flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" />
            {property.matchScore}% Match for You
          </span>
        </div>
      </div>

      {/* Grid: Details Left (2 Cols) + Sticky Reserve Right (1 Col) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Details */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <div className="flex items-center justify-between gap-4">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {property.title}
              </h1>
              <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-sm font-bold shrink-0">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span>{property.rating} ({property.reviewsCount} reviews)</span>
              </div>
            </div>
            <p className="text-sm text-muted mt-1 flex items-center gap-1">
              <MapPin className="w-4 h-4 text-accent" />
              <span>{property.locality}, {property.city} • {property.gender} Preference</span>
            </p>
          </div>

          {/* Transparent Trust Match Breakdown: "Why X%?" */}
          <div className="luxury-card p-6 space-y-3 bg-accent/5 border-accent/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-accent font-bold text-sm">
                <Sparkles className="w-4 h-4" />
                <span>Why {property.matchScore}% Match?</span>
              </div>
              <span className="text-xs text-muted font-medium">Verified by Recommendation Engine</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted pt-1">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong>₹2,000 under</strong> your monthly target budget</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong>7 min commute</strong> to workplace ({property.distance})</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong>3x Daily Meals</strong> included in rent</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong>Metro Station</strong> 400m away</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span><strong>4.9 ★ Excellent reviews</strong> from verified tenants</span>
              </div>
            </div>
          </div>

          {/* Amenities Grid */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-foreground">Included Amenities</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { label: 'High-speed WiFi', icon: Wifi },
                { label: 'Air Conditioning', icon: Wind },
                { label: '3x Meals Included', icon: Utensils },
                { label: 'EV Charging & Parking', icon: Car },
                { label: '24/7 Power Backup', icon: ShieldCheck },
                { label: 'Daily Housekeeping', icon: Clock },
              ].map((item, idx) => (
                <div key={idx} className="p-3 rounded-2xl bg-surface-secondary border border-border flex items-center gap-2.5 text-xs font-medium">
                  <item.icon className="w-4 h-4 text-accent shrink-0" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Owner Profile */}
          <div className="luxury-card p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-base">
                RK
              </div>
              <div>
                <h3 className="font-bold text-sm">Ramesh K. (Property Owner)</h3>
                <p className="text-xs text-muted">Verified Owner • Responds within 10 mins</p>
              </div>
            </div>
            <button className="px-4 py-2 rounded-full border border-border text-xs font-semibold hover:border-accent">
              Contact Owner
            </button>
          </div>
        </div>

        {/* Right Column: Sticky Reserve Card */}
        <div className="luxury-card p-6 space-y-6 sticky top-28 shadow-xl">
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-foreground">
                ₹{property.price.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-muted font-medium">/ month</span>
            </div>
            <p className="text-xs text-muted mt-1">
              Security Deposit: ₹{property.deposit.toLocaleString('en-IN')} (Refundable)
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-muted block mb-1">
                Move-In Date
              </label>
              <input
                type="date"
                value={moveInDate}
                onChange={(e) => setMoveInDate(e.target.value)}
                className="w-full p-3 rounded-2xl bg-surface-secondary border border-border text-xs font-medium outline-none focus:border-accent"
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-muted block mb-1">
                Stay Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full p-3 rounded-2xl bg-surface-secondary border border-border text-xs font-medium outline-none focus:border-accent"
              >
                <option value="3">3 Months</option>
                <option value="6">6 Months</option>
                <option value="12">12 Months (Best Rate)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleReserveStay}
            className="w-full py-3.5 rounded-full bg-accent text-white font-semibold text-xs hover:bg-accent-hover transition-all shadow-md flex items-center justify-center gap-2"
          >
            <span>Reserve Stay</span>
            <Sparkles className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-muted text-center">
            Zero Brokerage • Pay nothing until details are verified
          </p>
        </div>
      </div>
    </div>
  );
}
