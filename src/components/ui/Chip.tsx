import React from 'react';

interface ChipProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  variant?: 'default' | 'empty';
}

export function Chip({ children, icon, variant = 'default' }: ChipProps) {
  if (variant === 'empty') {
    return (
      <div className="inline-flex items-center gap-2 px-5 py-3 bg-gray-50 border-2 border-dashed border-gray-300 rounded-full text-sm text-gray-400">
        {children}
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 px-5 py-3 bg-teal-50 border border-teal-200 rounded-full text-sm text-teal-900 font-medium">
      {icon && <span className="text-teal-600">{icon}</span>}
      {children}
    </div>
  );
}
