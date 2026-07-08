'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Users, Sparkles, ShieldCheck, CheckCircle2, Send, Heart, MapPin, Briefcase } from 'lucide-react';

const MOCK_ROOMMATES = [
  {
    id: 'rm1',
    name: 'Ananya Verma',
    age: 24,
    occupation: 'Software Engineer',
    company: 'Microsoft',
    locality: 'Gachibowli, Hyderabad',
    budget: '₹14,000/mo',
    diet: 'Vegetarian',
    sleep: 'Early Sleeper',
    matchScore: 96,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    tags: ['Non-Smoker', 'Quiet Hours', 'Fitness Enthusiast', 'Hindi & English'],
    isVerified: true,
  },
  {
    id: 'rm2',
    name: 'Rohan Sharma',
    age: 25,
    occupation: 'Product Designer',
    company: 'Google',
    locality: 'HITEC City, Hyderabad',
    budget: '₹16,000/mo',
    diet: 'Flexible',
    sleep: 'Night Owl',
    matchScore: 92,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    tags: ['Non-Smoker', 'Pet Friendly', 'Design Enthusiast', 'English & Telugu'],
    isVerified: true,
  },
  {
    id: 'rm3',
    name: 'Priya Sundaram',
    age: 23,
    occupation: 'Data Analyst',
    company: 'Amazon',
    locality: 'Koramangala, Bengaluru',
    budget: '₹18,000/mo',
    diet: 'Vegetarian',
    sleep: 'Early Sleeper',
    matchScore: 89,
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80',
    tags: ['Non-Smoker', 'Baking', 'Yoga Practitioner', 'Tamil & English'],
    isVerified: true,
  },
];

export default function RoommatesPage() {
  const [requestedIds, setRequestedIds] = useState<string[]>([]);
  const [selectedCity, setSelectedCity] = useState('Hyderabad');

  const handleConnect = (id: string) => {
    setRequestedIds((prev) => [...prev, id]);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8 pb-16 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
              Social Matching Engine
            </span>
            <span className="text-xs text-muted flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> 100% Identity Verified Profiles
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight mt-1">
            Compatible Roommate Discovery
          </h1>
          <p className="text-xs text-muted mt-1">
            Matched by budget, work schedule, food habits, and lifestyle preferences.
          </p>
        </div>

        {/* City Switcher Filter */}
        <div className="flex items-center gap-2 bg-surface-secondary p-1 rounded-full border border-border">
          {['Hyderabad', 'Bengaluru', 'Pune'].map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedCity === city
                  ? 'bg-foreground text-background shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Safety Banner */}
      <div className="luxury-card p-4 bg-emerald-500/5 border-emerald-500/20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-xs">
          <div className="p-2 rounded-full bg-emerald-500/10 text-emerald-600 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="font-bold text-foreground">Nestiva Trust & Safety Protocol: </span>
            <span className="text-muted">All roomies undergo ID & corporate email verification prior to matching.</span>
          </div>
        </div>
        <span className="text-xs text-emerald-600 font-bold shrink-0 hidden sm:inline">Zero Scam Policy</span>
      </div>

      {/* Roommates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_ROOMMATES.map((rm) => {
          const isRequested = requestedIds.includes(rm.id);
          return (
            <div key={rm.id} className="luxury-card p-6 flex flex-col justify-between space-y-5">
              <div>
                {/* Header Row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 border border-border">
                      <Image src={rm.avatar} alt={rm.name} fill className="object-cover" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1 font-bold text-base text-foreground">
                        <span>{rm.name}, {rm.age}</span>
                        {rm.isVerified && (
                          <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-muted flex items-center gap-1">
                        <Briefcase className="w-3 h-3 text-accent" />
                        <span>{rm.occupation} at {rm.company}</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Compatibility Badge */}
                <div className="mt-4 p-2.5 rounded-2xl bg-accent/5 border border-accent/20 flex items-center justify-between">
                  <span className="text-xs font-bold text-accent flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> 7-Factor Match
                  </span>
                  <span className="px-2.5 py-0.5 text-xs font-extrabold bg-emerald-500 text-white rounded-full">
                    {rm.matchScore}% Score
                  </span>
                </div>

                {/* Info Details */}
                <div className="space-y-1.5 text-xs text-muted pt-3">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-muted" />
                    <span>{rm.locality}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border">
                    <span>Target Budget:</span>
                    <span className="font-bold text-foreground">{rm.budget}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border">
                    <span>Diet / Schedule:</span>
                    <span className="font-semibold text-foreground">{rm.diet} • {rm.sleep}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-3">
                  {rm.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-0.5 text-[10px] font-medium bg-surface-secondary text-muted rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleConnect(rm.id)}
                disabled={isRequested}
                className={`w-full py-3 rounded-full text-xs font-semibold transition-all shadow-sm flex items-center justify-center gap-2 ${
                  isRequested
                    ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/30'
                    : 'bg-accent text-white hover:bg-accent-hover'
                }`}
              >
                {isRequested ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Request Sent!</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>Connect & Share Flat</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
