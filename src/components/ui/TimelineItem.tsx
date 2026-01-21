import React from 'react';
import { Card } from './Card';

interface TimelineItemProps {
  icon: React.ReactNode;
  title: string;
  period: string;
  isCurrent: boolean;
  points: string[];
}

export function TimelineItem({ icon, title, period, isCurrent, points }: TimelineItemProps) {
  return (
    <Card>
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
          isCurrent ? 'bg-teal-100 text-teal-600' : 'bg-gray-100 text-gray-600'
        }`}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
              isCurrent ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-600'
            }`}>
              {period}
            </span>
          </div>
          <ul className="space-y-2">
            {points.map((point, index) => (
              <li key={index} className="text-gray-600 text-sm flex items-start gap-2">
                <span className="text-teal-600 mt-1">•</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
