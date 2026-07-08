import React from 'react';

export default function Loading() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-8">
      {/* Header Skeleton */}
      <div className="space-y-3">
        <div className="w-32 h-5 rounded-full skeleton-shimmer" />
        <div className="w-3/4 max-w-lg h-10 rounded-2xl skeleton-shimmer" />
        <div className="w-1/2 max-w-md h-4 rounded-xl skeleton-shimmer" />
      </div>

      {/* Grid Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
        {[1, 2, 3].map((idx) => (
          <div key={idx} className="luxury-card p-4 space-y-4">
            <div className="w-full aspect-[4/3] rounded-2xl skeleton-shimmer" />
            <div className="space-y-2">
              <div className="w-3/4 h-5 rounded-xl skeleton-shimmer" />
              <div className="w-1/2 h-4 rounded-lg skeleton-shimmer" />
            </div>
            <div className="flex justify-between items-center pt-2">
              <div className="w-24 h-6 rounded-xl skeleton-shimmer" />
              <div className="w-20 h-8 rounded-full skeleton-shimmer" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
