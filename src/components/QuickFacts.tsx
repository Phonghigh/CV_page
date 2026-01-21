import React from 'react';
import { Chip } from './ui/Chip';
import { User, MapPin, Code, GraduationCap } from 'lucide-react';

export function QuickFacts() {
  const facts = [
    { icon: <User className="w-4 h-4" />, label: 'Age: 22' },
    { icon: <MapPin className="w-4 h-4" />, label: 'Location: Vietnam' },
    { icon: <Code className="w-4 h-4" />, label: 'Fresher Backend Developer' },
    { icon: <GraduationCap className="w-4 h-4" />, label: 'School: UIT' },
  ];

  const emptyChips = Array(6).fill(null);

  return (
    <section className="py-12">
      <div className="flex flex-wrap gap-3">
        {facts.map((fact, index) => (
          <Chip key={index} icon={fact.icon}>
            {fact.label}
          </Chip>
        ))}
        {emptyChips.map((_, index) => (
          <Chip key={`empty-${index}`} variant="empty">
            + Add fact
          </Chip>
        ))}
      </div>
    </section>
  );
}
