import React from 'react';
import { SectionTitle } from './ui/SectionTitle';

export function Gallery() {
  const placeholders = Array(6).fill(null);

  return (
    <section className="py-12">
      <SectionTitle subtitle="Trips / Activities / Moments">Gallery</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {placeholders.map((_, index) => (
          <div
            key={index}
            className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-gray-200 hover:border-teal-400 transition-colors"
          >
            <span className="text-gray-400 font-medium text-sm">Replace image</span>
          </div>
        ))}
      </div>
    </section>
  );
}
