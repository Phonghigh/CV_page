import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { HobbyCard } from './ui/HobbyCard';
import { Mountain, Footprints, Zap, Plus } from 'lucide-react';

export function Hobbies() {
  return (
    <section className="py-12">
      <SectionTitle>Hobbies & Interests</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <HobbyCard icon={<Mountain className="w-6 h-6" />} label="Hiking" />
        <HobbyCard icon={<Mountain className="w-6 h-6" />} label="Mountain Climbing" />
        <HobbyCard icon={<Footprints className="w-6 h-6" />} label="Running" />
        <HobbyCard 
          icon={<Zap className="w-6 h-6" />} 
          label="Badminton" 
          featured={true}
        />
        <HobbyCard 
          icon={<Plus className="w-5 h-5" />} 
          label="Add hobby" 
          variant="empty"
        />
        <HobbyCard 
          icon={<Plus className="w-5 h-5" />} 
          label="Add hobby" 
          variant="empty"
        />
      </div>
    </section>
  );
}
