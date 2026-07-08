'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Search, Sun, Moon, Compass, Briefcase, Home, Users, Wallet, Sparkles } from 'lucide-react';
import { useThemeStore } from '@/stores/themeStore';
import { useCommandPaletteStore } from '@/stores/commandPaletteStore';
import { NotificationCenter } from '@/components/NotificationCenter';

const NAV_LINKS = [
  { href: '/explore', label: 'Explore', icon: Compass },
  { href: '/jobs', label: 'Jobs', icon: Briefcase },
  { href: '/properties', label: 'Stays', icon: Home },
  { href: '/roommates', label: 'Roommates', icon: Users },
  { href: '/budget', label: 'Budget', icon: Wallet },
];

export function Navbar() {
  const pathname = usePathname();
  const { isDark, toggleTheme } = useThemeStore();
  const { open: openCommandPalette } = useCommandPaletteStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        openCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [openCommandPalette]);

  return (
    <header className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl">
      <nav className="glass-panel px-4 py-3 rounded-full flex items-center justify-between shadow-lg transition-all duration-300">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 pl-2 group">
          <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center font-bold text-sm transition-transform duration-300 group-hover:scale-105">
            N
          </div>
          <span className="font-semibold text-lg tracking-tight font-sans">
            Nestiva
          </span>
          <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] uppercase font-bold tracking-widest bg-accent/10 text-accent rounded-full">
            Luxury
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-foreground text-background font-semibold shadow-sm'
                    : 'text-muted hover:text-foreground hover:bg-surface-secondary'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Actions (Search, Notifications, Theme, AI Guide) */}
        <div className="flex items-center gap-2">
          {/* Cmd + K Trigger Button */}
          <button
            onClick={openCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-secondary border border-border text-xs text-muted hover:text-foreground hover:border-accent transition-all"
            aria-label="Search Nestiva"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Search...</span>
            <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-background rounded border border-border">
              ⌘K
            </kbd>
          </button>

          {/* In-App Notification Center */}
          <NotificationCenter />

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-muted hover:text-foreground hover:bg-surface-secondary transition-all"
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* AI Assistant CTA */}
          <Link
            href="/assistant"
            className="hidden sm:flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-accent text-white text-xs font-semibold hover:bg-accent-hover transition-all shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Guide</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
