'use client';

import React, { useState } from 'react';
import { Wallet, Sparkles, PieChart, ArrowRight } from 'lucide-react';

export default function BudgetPage() {
  const [income, setIncome] = useState(65000);
  const [rent, setRent] = useState(12000);
  const [food, setFood] = useState(6000);
  const [commute, setCommute] = useState(3000);
  const [utilities, setUtilities] = useState(2500);

  const totalExpense = rent + food + commute + utilities;
  const remainingSavings = income - totalExpense;

  return (
    <div className="max-w-5xl mx-auto px-6 space-y-8">
      <div>
        <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-accent/10 text-accent rounded-full">
          Smart Budgeting Engine
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight mt-2">
          Monthly Relocation Budget Allocation
        </h1>
        <p className="text-muted text-sm mt-1">
          Adjust sliders to project expenses, savings targets, and area affordability.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sliders Form */}
        <div className="lg:col-span-2 luxury-card p-6 space-y-6">
          <h2 className="font-bold text-lg">Financial Input & Allocation</h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>Monthly Net Salary</span>
                <span className="text-accent">₹{income.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="20000"
                max="250000"
                step="5000"
                value={income}
                onChange={(e) => setIncome(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>Estimated Rent (PG / Flat)</span>
                <span className="text-foreground">₹{rent.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="5000"
                max="50000"
                step="1000"
                value={rent}
                onChange={(e) => setRent(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>Food & Mess Subscription</span>
                <span className="text-foreground">₹{food.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="2000"
                max="20000"
                step="500"
                value={food}
                onChange={(e) => setFood(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>Commute & Transit</span>
                <span className="text-foreground">₹{commute.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="15000"
                step="500"
                value={commute}
                onChange={(e) => setCommute(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-semibold mb-1">
                <span>Utilities & WiFi</span>
                <span className="text-foreground">₹{utilities.toLocaleString('en-IN')}</span>
              </div>
              <input
                type="range"
                min="1000"
                max="10000"
                step="500"
                value={utilities}
                onChange={(e) => setUtilities(Number(e.target.value))}
                className="w-full accent-accent"
              />
            </div>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="luxury-card p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h2 className="font-bold text-lg flex items-center gap-2">
              <PieChart className="w-5 h-5 text-accent" />
              <span>Summary</span>
            </h2>

            <div className="p-4 rounded-2xl bg-surface-secondary space-y-2">
              <div className="flex justify-between text-xs text-muted">
                <span>Total Fixed Expenses</span>
                <span className="font-bold text-foreground">₹{totalExpense.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-xs text-muted">
                <span>Monthly Savings Target</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  ₹{remainingSavings.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="w-full h-1.5 bg-border rounded-full overflow-hidden mt-2">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${Math.max(0, Math.min(100, (remainingSavings / income) * 100))}%` }}
                />
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-accent/10 border border-accent/20 text-xs text-accent space-y-1">
              <div className="font-bold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> AI Insight
              </div>
              <p className="text-muted text-[11px]">
                Rent is {Math.round((rent / income) * 100)}% of your income. In HITEC City, this is within healthy limits (&lt;25%).
              </p>
            </div>
          </div>

          <button className="w-full py-3 rounded-full bg-accent text-white font-semibold text-xs hover:bg-accent-hover flex items-center justify-center gap-2 shadow-md">
            <span>Save Budget Plan</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
