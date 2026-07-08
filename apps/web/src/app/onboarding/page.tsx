'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, ArrowRight, UserCheck, MapPin, Wallet, Briefcase } from 'lucide-react';
import { UserPersonaEnum, MOCK_CITIES } from '@nestiva/shared';

export default function OnboardingPage() {
  const router = useRouter();
  const [persona, setPersona] = useState<UserPersonaEnum>(UserPersonaEnum.SOFTWARE_EMPLOYEE);
  const [targetCity, setTargetCity] = useState('Hyderabad');
  const [budget, setBudget] = useState(25000);
  const [office, setOffice] = useState('HITEC City');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      router.push('/');
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <div className="luxury-card p-8 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto">
            <Sparkles className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Personalize Your Relocation Experience</h1>
          <p className="text-xs text-muted max-w-md mx-auto">
            Tell Nestiva about your career stage and relocation preferences so our AI engine can tailor stays, commute routes, and budget targets.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Persona Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted block">
              1. Primary Persona
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { id: UserPersonaEnum.SOFTWARE_EMPLOYEE, label: 'Software Employee', icon: Briefcase },
                { id: UserPersonaEnum.FRESHER, label: 'Fresher / First Job', icon: UserCheck },
                { id: UserPersonaEnum.STUDENT, label: 'Student', icon: Sparkles },
                { id: UserPersonaEnum.REMOTE_WORKER, label: 'Remote / Nomad', icon: MapPin },
              ].map((item) => (
                <div
                  key={item.id}
                  onClick={() => setPersona(item.id)}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                    persona === item.id
                      ? 'bg-accent/10 border-accent text-foreground font-semibold'
                      : 'bg-surface-secondary/50 border-border text-muted hover:border-accent/40'
                  }`}
                >
                  <item.icon className="w-4 h-4 text-accent" />
                  <span className="text-xs font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Target City */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted block">
              2. Destination City
            </label>
            <select
              value={targetCity}
              onChange={(e) => setTargetCity(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-surface-secondary border border-border text-foreground text-xs font-medium outline-none focus:border-accent"
            >
              {MOCK_CITIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.name}, {c.state} ({c.popularArea})
                </option>
              ))}
            </select>
          </div>

          {/* Office Location */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted block">
              3. Office / University Locality
            </label>
            <input
              type="text"
              value={office}
              onChange={(e) => setOffice(e.target.value)}
              placeholder="e.g. HITEC City, Koramangala, Viman Nagar"
              className="w-full p-3.5 rounded-2xl bg-surface-secondary border border-border text-foreground text-xs outline-none focus:border-accent"
              required
            />
          </div>

          {/* Monthly Budget Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold uppercase tracking-wider">
              <span className="text-muted">4. Monthly Stay Budget Target</span>
              <span className="text-accent font-mono font-bold">₹{budget.toLocaleString('en-IN')}/mo</span>
            </div>
            <input
              type="range"
              min="5000"
              max="60000"
              step="1000"
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full accent-accent"
            />
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-full bg-accent text-white font-semibold text-xs hover:bg-accent-hover transition-all flex items-center justify-center gap-2 shadow-md disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Personalizing your journey...' : 'Complete Setup & Launch Experience'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
