import React from 'react';

interface IconTextRowProps {
  icon: React.ReactNode;
  children: React.ReactNode;
}

export function IconTextRow({ icon, children }: IconTextRowProps) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0 w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
