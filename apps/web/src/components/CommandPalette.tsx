'use client';

import React, { useState, useEffect } from 'react';
import { Search, X, Building2, Briefcase, Home, Sparkles, MapPin, ArrowRight } from 'lucide-react';
import { useCommandPaletteStore } from '@/stores/commandPaletteStore';
import { MOCK_PROPERTIES, MOCK_COMPANIES, MOCK_CITIES } from '@nestiva/shared';

export function CommandPalette() {
  const { isOpen, close } = useCommandPaletteStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleEscape);
    }
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, close]);

  if (!isOpen) return null;

  const filteredCities = MOCK_CITIES.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );
  const filteredCompanies = MOCK_COMPANIES.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );
  const filteredProperties = MOCK_PROPERTIES.filter((p) =>
    p.title.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-surface border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        {/* Search Input Bar */}
        <div className="flex items-center px-5 py-4 border-b border-border gap-3">
          <Search className="w-5 h-5 text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search PGs, jobs, companies, or ask AI (e.g. 'PG near HITEC City under 10k')..."
            className="w-full bg-transparent border-none outline-none text-foreground placeholder:text-muted text-sm sm:text-base font-sans"
            autoFocus
          />
          <button
            onClick={close}
            className="p-1 rounded-full text-muted hover:text-foreground hover:bg-surface-secondary transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 max-h-[60vh] overflow-y-auto space-y-4 font-sans">
          {/* AI Quick Query Suggestion */}
          {query.trim().length > 0 && (
            <div className="p-3 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-between cursor-pointer hover:bg-accent/15 transition-all">
              <div className="flex items-center gap-2 text-accent text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>Ask AI Guide: &quot;{query}&quot;</span>
              </div>
              <ArrowRight className="w-4 h-4 text-accent" />
            </div>
          )}

          {/* Cities Section */}
          {filteredCities.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted px-3 mb-2">
                Cities & Destinaton
              </div>
              <div className="space-y-1">
                {filteredCities.map((city) => (
                  <div
                    key={city.id}
                    onClick={close}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-surface-secondary cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-surface-secondary text-foreground">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{city.name}</div>
                        <div className="text-xs text-muted">{city.state} • {city.popularArea}</div>
                      </div>
                    </div>
                    <span className="text-xs text-muted font-medium">{city.count}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Companies Section */}
          {filteredCompanies.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted px-3 mb-2">
                Top Companies
              </div>
              <div className="space-y-1">
                {filteredCompanies.map((company) => (
                  <div
                    key={company.id}
                    onClick={close}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-surface-secondary cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{company.logo}</span>
                      <div>
                        <div className="text-sm font-semibold">{company.name}</div>
                        <div className="text-xs text-muted">{company.locality}, {company.city}</div>
                      </div>
                    </div>
                    <span className="text-xs text-accent font-semibold">{company.openJobs} Jobs</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Properties Section */}
          {filteredProperties.length > 0 && (
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-muted px-3 mb-2">
                Recommended Stays
              </div>
              <div className="space-y-1">
                {filteredProperties.map((prop) => (
                  <div
                    key={prop.id}
                    onClick={close}
                    className="flex items-center justify-between p-3 rounded-2xl hover:bg-surface-secondary cursor-pointer transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-full bg-surface-secondary text-foreground">
                        <Home className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold">{prop.title}</div>
                        <div className="text-xs text-muted">{prop.locality}, {prop.city} • ₹{prop.price.toLocaleString('en-IN')}/mo</div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 text-xs font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full">
                      {prop.matchScore}% Match
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredCities.length === 0 && filteredCompanies.length === 0 && filteredProperties.length === 0 && (
            <div className="py-12 text-center text-muted">
              <p className="text-sm">No exact matches found for &quot;{query}&quot;</p>
              <p className="text-xs mt-1">Try searching for &quot;Hyderabad&quot;, &quot;Microsoft&quot;, or &quot;Studio Apartment&quot;</p>
            </div>
          )}
        </div>

        {/* Footer info bar */}
        <div className="px-5 py-3 border-t border-border bg-surface-secondary text-xs text-muted flex items-center justify-between">
          <span>Navigate with Arrow keys</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
