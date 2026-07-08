'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { Sparkles, CheckCircle2, ShieldCheck, ArrowRight, Home, CreditCard } from 'lucide-react';
import { MOCK_PROPERTIES } from '@nestiva/shared';
import { useJourneyStore } from '@/stores/journeyStore';

export default function BookingConfirmPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const propertyId = searchParams.get('propertyId') || 'prop1';
  const moveInDate = searchParams.get('date') || '2026-08-01';
  const duration = searchParams.get('duration') || '6';

  const property = MOCK_PROPERTIES.find((p) => p.id === propertyId) || MOCK_PROPERTIES[0];
  const { toggleStep } = useJourneyStore();

  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const firstMonthRent = property.price;
  const deposit = property.deposit;
  const grandTotal = firstMonthRent + deposit;

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      toggleStep('booking_confirm'); // mark final relocation journey step complete
    }, 1200);
  };

  if (isSuccess) {
    return (
      <div className="max-w-md mx-auto px-6 py-16 text-center space-y-6 font-sans">
        <div className="w-20 h-20 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto shadow-lg animate-in zoom-in duration-300">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <span className="px-3 py-1 text-xs font-bold bg-emerald-500/10 text-emerald-600 rounded-full">
            Booking Confirmed 🎉
          </span>
          <h1 className="text-2xl font-bold tracking-tight">Your Move is Locked!</h1>
          <p className="text-xs text-muted leading-relaxed">
            Invoice #NST-2026-0881 has been sent to your email. Relocation Journey marked 100% complete!
          </p>
        </div>

        <div className="luxury-card p-4 text-left space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-muted">Property:</span>
            <span className="font-bold">{property.title}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Move-in Date:</span>
            <span className="font-bold">{moveInDate}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted">Paid Amount:</span>
            <span className="font-bold text-accent">₹{grandTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-foreground text-background font-semibold text-xs hover:bg-accent hover:text-white transition-all shadow-md"
        >
          <span>Return to Relocation OS</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-8 font-sans">
      <div className="luxury-card p-8 space-y-8">
        <div>
          <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
            Booking Confirmation
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight mt-2">Confirm Your Accommodation Move</h1>
          <p className="text-xs text-muted mt-1">Review dates, deposit policy, and complete booking.</p>
        </div>

        {/* Property Summary */}
        <div className="p-4 rounded-2xl bg-surface-secondary border border-border flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0">
            <img src={property.image} alt={property.title} className="object-cover w-full h-full" />
          </div>
          <div>
            <h2 className="font-bold text-sm">{property.title}</h2>
            <p className="text-xs text-muted">{property.locality}, {property.city} • {property.type}</p>
            <p className="text-xs font-semibold text-accent mt-0.5">Move-in: {moveInDate} ({duration} Months)</p>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Payment Breakdown</h3>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted">First Month Rent</span>
              <span className="font-semibold">₹{firstMonthRent.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted">Security Deposit (100% Refundable)</span>
              <span className="font-semibold">₹{deposit.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-border">
              <span className="text-muted">Nestiva Convenience Fee</span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400">FREE (Zero Brokerage)</span>
            </div>
            <div className="flex justify-between py-2 text-sm font-extrabold text-foreground">
              <span>Total Payable Now</span>
              <span className="text-accent text-base">₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Stripe Payment Trigger Button */}
        <button
          onClick={handlePay}
          disabled={isProcessing}
          className="w-full py-4 rounded-full bg-accent text-white font-semibold text-xs hover:bg-accent-hover transition-all shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <CreditCard className="w-4 h-4" />
          <span>{isProcessing ? 'Processing Payment via Stripe...' : `Pay ₹${grandTotal.toLocaleString('en-IN')} & Confirm Move`}</span>
        </button>

        <p className="text-[11px] text-muted text-center flex items-center justify-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
          <span>Encrypted Stripe Checkout • 100% Refund Guarantee</span>
        </p>
      </div>
    </div>
  );
}
