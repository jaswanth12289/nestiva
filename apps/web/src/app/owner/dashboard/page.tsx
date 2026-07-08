'use client';

import React from 'react';
import { Home, Users, Wallet, TrendingUp, Calendar, CheckCircle2, ShieldCheck, Plus, Building2 } from 'lucide-react';

const MOCK_RESERVATIONS = [
  { id: 'b1', tenant: 'Ananya Verma', property: 'The Neo Sanctuary Co-Living', room: 'Private Suite #302', moveIn: '2026-08-01', amount: '₹43,500', status: 'CONFIRMED' },
  { id: 'b2', tenant: 'Rohan Sharma', property: 'Aura Luxury PG for Professionals', room: 'Double Sharing #104', moveIn: '2026-08-05', amount: '₹29,400', status: 'CONFIRMED' },
  { id: 'b3', tenant: 'Vikram Reddy', property: 'Minimalist Studio Apartment', room: 'Studio #501', moveIn: '2026-08-15', amount: '₹72,000', status: 'CONFIRMED' },
];

export default function OwnerDashboardPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8 pb-16 font-sans">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
              Property Partner OS
            </span>
            <span className="text-xs text-muted flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Verified Host
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-1">
            Property Manager Dashboard
          </h1>
        </div>

        <button className="px-5 py-2.5 rounded-full bg-foreground text-background text-xs font-semibold hover:bg-accent hover:text-white transition-all flex items-center gap-2 shadow-md">
          <Plus className="w-4 h-4" />
          <span>Add New Property Listing</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Total Revenue</span>
            <Wallet className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-black text-foreground">₹1,84,500</div>
          <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +14.2% vs last month
          </div>
        </div>

        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Active Reservations</span>
            <Users className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-black text-foreground">12 Stayers</div>
          <div className="text-[11px] text-muted">Across 3 properties</div>
        </div>

        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Occupancy Rate</span>
            <Home className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">88%</div>
          <div className="w-full h-1.5 bg-surface-secondary rounded-full overflow-hidden mt-1">
            <div className="h-full bg-emerald-500 rounded-full w-[88%]" />
          </div>
        </div>

        <div className="luxury-card p-5 space-y-2">
          <div className="flex items-center justify-between text-muted text-xs">
            <span>Managed Properties</span>
            <Building2 className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-black text-foreground">3 Stays</div>
          <div className="text-[11px] text-muted">Hyderabad & Bengaluru</div>
        </div>
      </div>

      {/* Recent Reservations Table */}
      <div className="luxury-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-lg text-foreground">Recent Tenant Reservations</h2>
          <span className="text-xs text-accent font-semibold cursor-pointer hover:underline">View All Bookings</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-border text-[11px] font-bold uppercase tracking-wider text-muted">
                <th className="py-3 px-4">Tenant</th>
                <th className="py-3 px-4">Property</th>
                <th className="py-3 px-4">Room & Move-In</th>
                <th className="py-3 px-4">Paid Amount</th>
                <th className="py-3 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-xs">
              {MOCK_RESERVATIONS.map((res) => (
                <tr key={res.id} className="hover:bg-surface-secondary/50 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-foreground">{res.tenant}</td>
                  <td className="py-3.5 px-4 text-muted">{res.property}</td>
                  <td className="py-3.5 px-4 text-muted">
                    {res.room} • <span className="text-foreground font-medium">{res.moveIn}</span>
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-foreground">{res.amount}</td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="px-2.5 py-1 text-[10px] font-bold bg-emerald-500/10 text-emerald-600 rounded-full">
                      {res.status}
                    </span>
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
