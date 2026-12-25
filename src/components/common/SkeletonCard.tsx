import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="flex flex-col gap-3 bg-white rounded-none">
      <div className="w-full aspect-[4/5] skeleton-shimmer rounded-none" />
      <div className="space-y-2 py-2 px-4 flex flex-col items-center">
        <div className="h-3 w-2/3 skeleton-shimmer rounded-none" />
        <div className="h-3 w-1/3 skeleton-shimmer rounded-none" />
      </div>
    </div>
  );
};
