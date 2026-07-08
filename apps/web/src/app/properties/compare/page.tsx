'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Star, Check, X } from 'lucide-react';
import { MOCK_PROPERTIES } from '@nestiva/shared';

export default function ComparePropertiesPage() {
  const compareItems = MOCK_PROPERTIES.slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 space-y-8 pb-16 font-sans">
      <div>
        <Link
          href="/properties"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Stays</span>
        </Link>
        <h1 className="text-3xl font-extrabold tracking-tight">Side-by-Side Property Comparison</h1>
        <p className="text-muted text-sm mt-1">
          Comparing price, AI compatibility score, amenities, deposit, and commute metrics.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr>
              <th className="p-4 w-1/4 text-xs font-bold uppercase tracking-wider text-muted border-b border-border">
                Features & Metrics
              </th>
              {compareItems.map((item) => (
                <th key={item.id} className="p-4 w-1/4 border-b border-border">
                  <div className="space-y-2">
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface-secondary">
                      <Image src={item.image} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="font-bold text-sm text-foreground line-clamp-1">{item.title}</div>
                    <div className="text-xs text-muted">{item.locality}, {item.city}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border text-sm">
            <tr>
              <td className="p-4 font-semibold text-muted text-xs">AI Match Score</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4 font-bold text-accent">
                  <span className="px-2.5 py-1 text-xs bg-emerald-500/10 text-emerald-600 rounded-full inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> {item.matchScore}%
                  </span>
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-muted text-xs">Monthly Rent</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4 font-extrabold text-foreground text-base">
                  ₹{item.price.toLocaleString('en-IN')}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-muted text-xs">Security Deposit</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4 font-medium text-muted">
                  ₹{item.deposit.toLocaleString('en-IN')}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-muted text-xs">Rating</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4 font-bold text-amber-500">
                  ★ {item.rating} ({item.reviewsCount})
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-muted text-xs">Distance to Office</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4 text-xs font-medium text-foreground">
                  {item.distance}
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-muted text-xs">Property Type</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4 text-xs font-semibold text-foreground">
                  {item.type} ({item.gender})
                </td>
              ))}
            </tr>

            <tr>
              <td className="p-4 font-semibold text-muted text-xs">Action</td>
              {compareItems.map((item) => (
                <td key={item.id} className="p-4">
                  <Link
                    href={`/properties/${item.id}`}
                    className="inline-block px-4 py-2 rounded-full bg-foreground text-background text-xs font-semibold hover:bg-accent hover:text-white transition-all text-center"
                  >
                    View Stay
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
