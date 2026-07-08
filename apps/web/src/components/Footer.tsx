'use client';

import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-surface py-12 px-6 mt-24 text-sm text-muted">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-xs">
            N
          </div>
          <span className="font-bold text-foreground text-base">Nestiva</span>
          <span className="text-xs text-muted">
            © {new Date().getFullYear()} Nestiva Inc. Neo-Minimal Relocation Operating System.
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs font-medium">
          <Link href="/explore" className="hover:text-foreground transition-colors">
            Cities
          </Link>
          <Link href="/jobs" className="hover:text-foreground transition-colors">
            Jobs
          </Link>
          <Link href="/properties" className="hover:text-foreground transition-colors">
            Stays
          </Link>
          <Link href="/roommates" className="hover:text-foreground transition-colors">
            Roommates
          </Link>
          <Link href="/budget" className="hover:text-foreground transition-colors">
            Budget
          </Link>
          <Link href="/assistant" className="hover:text-foreground transition-colors">
            AI Guide
          </Link>
        </div>
      </div>
    </footer>
  );
}
