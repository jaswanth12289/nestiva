'use client';

import React, { useState } from 'react';
import {
  Users,
  Building2,
  Briefcase,
  Wallet,
  TrendingUp,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Search,
  Filter,
  Eye,
  MoreVertical,
} from 'lucide-react';

const MOCK_PLATFORM_STATS = {
  totalUsers: 1420,
  activeBookings: 88,
  totalRevenue: '₹24,85,000',
  aiQueriesCount: 3840,
  verifiedProperties: 124,
  pendingModeration: 5,
};

const MOCK_MODERATION_ITEMS = [
  { id: 'p1', title: 'The Neo Sanctuary Co-Living', type: 'Property', owner: 'Ramesh K.', status: 'PENDING', city: 'Hyderabad', date: '2026-07-05' },
  { id: 'p2', title: 'ZenITH PG for Women', type: 'Property', owner: 'Sita M.', status: 'PENDING', city: 'Bengaluru', date: '2026-07-06' },
  { id: 'u1', title: 'User Verification #481', type: 'Identity', owner: 'Vikram R.', status: 'PENDING', city: 'Pune', date: '2026-07-06' },
];

export default function AdminDashboardPage() {
  const [items, setItems] = useState(MOCK_MODERATION_ITEMS);

  const handleApprove = (id: string) => {
    setItems((prev) => prev.map((item) => (item.id === id ? { ...item, status: 'APPROVED' } : item)));
  };

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8 pb-16 font-sans">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-500 rounded-full">
              Platform Governance
            </span>
            <span className="text-xs text-muted flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> System Admin Role Active
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Nestiva Central Admin Platform
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-full bg-surface-secondary border border-border text-xs font-semibold text-foreground flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-accent animate-spin" />
            <span>System Health: 100% Operational</span>
          </span>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Total Platform Revenue</span>
            <Wallet className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-foreground">{MOCK_PLATFORM_STATS.totalRevenue}</div>
          <div className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +18.4% vs last month
          </div>
        </div>

        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Active Platform Users</span>
            <Users className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-black text-foreground">{MOCK_PLATFORM_STATS.totalUsers.toLocaleString()}</div>
          <div className="text-[11px] text-muted">Stayers, Owners & HRs</div>
        </div>

        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Gemini AI Queries Processed</span>
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-black text-accent">{MOCK_PLATFORM_STATS.aiQueriesCount.toLocaleString()}</div>
          <div className="text-[11px] text-muted">99.4% Latency SLA</div>
        </div>
      </div>

      {/* Moderation Queue */}
      <div className="luxury-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold text-lg text-foreground">Moderation & Verification Queue</h2>
            <p className="text-xs text-muted">Review new stay listings and user identity verifications</p>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 font-bold text-xs">
            {items.filter((i) => i.status === 'PENDING').length} Pending Review
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted">
                <th className="py-3 px-4">Item Title</th>
                <th className="py-3 px-4">Type</th>
                <th className="py-3 px-4">Submitter</th>
                <th className="py-3 px-4">City</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-surface-secondary/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-foreground">{item.title}</td>
                  <td className="py-3.5 px-4 text-muted">{item.type}</td>
                  <td className="py-3.5 px-4 text-muted">{item.owner}</td>
                  <td className="py-3.5 px-4 text-muted">{item.city}</td>
                  <td className="py-3.5 px-4 text-right">
                    {item.status === 'APPROVED' ? (
                      <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-500/10 text-emerald-600 rounded-full">
                        Approved
                      </span>
                    ) : (
                      <button
                        onClick={() => handleApprove(item.id)}
                        className="px-3 py-1 rounded-full bg-emerald-500 text-white font-semibold text-[11px] hover:bg-emerald-600 transition-all shadow-sm"
                      >
                        Approve Item
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
