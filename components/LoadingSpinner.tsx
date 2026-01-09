
import React from 'react';

export const LoadingSpinner: React.FC<{ message?: string }> = ({ message = "Tuning into the world's frequency..." }) => (
  <div className="flex flex-col items-center justify-center py-20 space-y-6">
    <div className="relative h-24 w-24">
      <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
      <div className="absolute inset-0 rounded-full border-t-4 border-blue-500 animate-spin"></div>
      <div className="absolute inset-2 rounded-full border-r-4 border-indigo-500 animate-[spin_1.5s_linear_infinite]"></div>
      <div className="absolute inset-4 rounded-full border-b-4 border-purple-500 animate-[spin_2s_linear_infinite]"></div>
    </div>
    <p className="text-slate-400 font-medium animate-pulse">{message}</p>
  </div>
);
