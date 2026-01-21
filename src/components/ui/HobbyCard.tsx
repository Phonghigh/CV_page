import React from 'react';

interface HobbyCardProps {
  icon: React.ReactNode;
  label: string;
  featured?: boolean;
  variant?: 'default' | 'empty';
}

export function HobbyCard({ icon, label, featured = false, variant = 'default' }: HobbyCardProps) {
  if (variant === 'empty') {
    return (
      <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 hover:border-teal-400 hover:bg-teal-50/30 transition-all cursor-pointer">
        <div className="text-gray-400">
          {icon}
        </div>
        <span className="text-sm font-medium text-gray-400 text-center">{label}</span>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-6 flex flex-col items-center justify-center gap-3 transition-all ${
      featured 
        ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30 scale-105' 
        : 'bg-white border border-gray-200 hover:border-teal-400 hover:shadow-md'
    }`}>
      <div className={featured ? 'text-white' : 'text-teal-600'}>
        {icon}
      </div>
      <span className={`text-sm font-medium text-center ${featured ? 'text-white' : 'text-gray-900'}`}>
        {label}
      </span>
    </div>
  );
}
