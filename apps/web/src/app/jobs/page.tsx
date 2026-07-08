'use client';

import React from 'react';
import { Briefcase, MapPin, Building2, ExternalLink } from 'lucide-react';
import { MOCK_COMPANIES } from '@nestiva/shared';

const MOCK_JOBS = [
  { id: 'j1', title: 'Senior Frontend Engineer (React/Next.js)', company: 'Microsoft', city: 'Hyderabad', salary: '₹24 - 36 LPA', type: 'FULL_TIME', match: 96 },
  { id: 'j2', title: 'Full Stack Developer', company: 'Google', city: 'Bengaluru', salary: '₹28 - 42 LPA', type: 'HYBRID', match: 94 },
  { id: 'j3', title: 'SDE-2 Backend (Node.js/Go)', company: 'Amazon', city: 'Hyderabad', salary: '₹22 - 32 LPA', type: 'FULL_TIME', match: 91 },
  { id: 'j4', title: 'UI/UX Designer', company: 'Uber', city: 'Bengaluru', salary: '₹18 - 26 LPA', type: 'HYBRID', match: 89 },
];

export default function JobsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8">
      <div>
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
          Career Directory
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight mt-2">
          Find Jobs & Connect to Nearby Stays
        </h1>
        <p className="text-muted text-sm mt-1">
          Every job saved automatically surfaces nearby PGs, commute routes, and budget breakdowns.
        </p>
      </div>

      <div className="space-y-4">
        {MOCK_JOBS.map((job) => (
          <div key={job.id} className="luxury-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-[10px] font-bold bg-emerald-500/10 text-emerald-600 rounded-full">
                  {job.match}% AI Suitability
                </span>
                <span className="text-xs text-muted font-medium">{job.type}</span>
              </div>
              <h2 className="text-lg font-bold text-foreground">{job.title}</h2>
              <div className="flex items-center gap-4 text-xs text-muted">
                <span className="flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5" /> {job.company}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {job.city}
                </span>
                <span className="font-semibold text-foreground">{job.salary}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-4 py-2 rounded-full border border-border text-xs font-semibold hover:border-accent">
                View Nearby PGs
              </button>
              <button className="px-5 py-2 rounded-full bg-foreground text-background text-xs font-semibold hover:bg-accent hover:text-white flex items-center gap-1.5">
                <span>Apply</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
