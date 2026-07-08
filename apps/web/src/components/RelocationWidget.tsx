'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Circle, ArrowRight, Sparkles, MapPin, Briefcase, Home, Users, Wallet, Check } from 'lucide-react';
import { useJourneyStore } from '@/stores/journeyStore';

export function RelocationWidget() {
  const { steps, completedCount, progressPercent, toggleStep } = useJourneyStore();

  return (
    <div className="luxury-card p-6 sm:p-8 space-y-6">
      {/* Header & Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
              Relocation Journey
            </span>
            <span className="text-xs text-muted font-medium">
              Step {completedCount} of {steps.length} Completed
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight mt-1">
            Your Relocation Operating System
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-2xl font-black text-accent">{progressPercent}%</div>
            <div className="text-[10px] text-muted uppercase tracking-wider font-semibold">Overall Progress</div>
          </div>
        </div>
      </div>

      {/* Progress Line */}
      <div className="w-full h-2 bg-surface-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-accent transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* 8 Step Timeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
        {steps.map((step) => {
          const isDone = step.isCompleted;
          return (
            <div
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                isDone
                  ? 'bg-accent/5 border-accent/30 text-foreground'
                  : 'bg-surface-secondary/50 border-border text-muted hover:border-accent/40'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-3">
                <span className="text-xs font-bold text-muted">0{step.order}</span>
                <button
                  className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    isDone ? 'bg-accent text-white shadow-sm scale-110' : 'border border-border text-transparent hover:border-accent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              </div>

              <div>
                <div className={`text-sm font-semibold ${isDone ? 'text-foreground' : 'text-foreground/80'}`}>
                  {step.title}
                </div>
                <div className="text-xs text-muted mt-0.5 line-clamp-1">
                  {step.subtitle}
                </div>
              </div>

              <Link
                href={step.route}
                onClick={(e) => e.stopPropagation()}
                className="mt-4 flex items-center justify-between text-[11px] font-semibold text-accent hover:underline pt-2 border-t border-border/40"
              >
                <span>Action</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
