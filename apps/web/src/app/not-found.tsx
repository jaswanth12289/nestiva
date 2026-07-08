'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6">
      <div className="luxury-card max-w-md w-full p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto">
          <Compass className="w-8 h-8" />
        </div>

        <div>
          <span className="text-4xl font-black text-foreground font-mono">404</span>
          <h1 className="text-2xl font-bold text-foreground mt-2">Page Not Found</h1>
          <p className="text-muted text-xs leading-relaxed mt-2">
            This relocation destination or page has moved. Let&apos;s get you back on track.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-semibold text-xs hover:bg-accent hover:text-white transition-all shadow-md"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Dashboard</span>
        </Link>
      </div>
    </div>
  );
}
