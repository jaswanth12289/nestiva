'use client';

import React, { useState } from 'react';
import { Bell, Check, Sparkles, Home, MapPin, X } from 'lucide-react';

interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'BOOKING' | 'JOURNEY' | 'INFO';
  isRead: boolean;
  time: string;
}

export function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n1',
      title: 'Booking Confirmed 🎉',
      message: 'Your stay reservation #NST-2026-0881 at The Neo Sanctuary Co-Living has been confirmed!',
      type: 'BOOKING',
      isRead: false,
      time: '10m ago',
    },
    {
      id: 'n2',
      title: 'Relocation Journey Update',
      message: 'Step 3 (Find Accommodation) marked complete. 5 steps remaining.',
      type: 'JOURNEY',
      isRead: false,
      time: '1h ago',
    },
    {
      id: 'n3',
      title: 'New Jobs Near HITEC City',
      message: 'Microsoft & Google added 12 new engineering openings matching your persona.',
      type: 'INFO',
      isRead: true,
      time: '1d ago',
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  return (
    <div className="relative font-sans">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full text-muted hover:text-foreground hover:bg-surface-secondary transition-all"
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent animate-pulse" />
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 luxury-card p-4 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">Notifications</span>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-bold bg-accent/10 text-accent rounded-full">
                  {unreadCount} New
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllRead}
                  className="text-[11px] font-semibold text-accent hover:underline flex items-center gap-1"
                >
                  <Check className="w-3 h-3" /> Mark read
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 text-muted hover:text-foreground rounded-full hover:bg-surface-secondary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-2 py-3 max-h-80 overflow-y-auto">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`p-3 rounded-2xl border transition-all flex items-start gap-3 ${
                  n.isRead
                    ? 'bg-transparent border-transparent text-muted'
                    : 'bg-accent/5 border-accent/20 text-foreground font-medium'
                }`}
              >
                <div className="p-2 rounded-full bg-surface-secondary text-accent shrink-0 mt-0.5">
                  {n.type === 'BOOKING' ? (
                    <Home className="w-3.5 h-3.5" />
                  ) : n.type === 'JOURNEY' ? (
                    <Sparkles className="w-3.5 h-3.5" />
                  ) : (
                    <MapPin className="w-3.5 h-3.5" />
                  )}
                </div>
                <div className="space-y-1 text-xs">
                  <div className="font-bold flex items-center justify-between">
                    <span>{n.title}</span>
                    <span className="text-[10px] text-muted font-normal">{n.time}</span>
                  </div>
                  <p className="text-[11px] text-muted leading-snug">{n.message}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
