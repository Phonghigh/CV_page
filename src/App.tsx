import React from 'react';
import { Hero } from './components/Hero';
import { QuickFacts } from './components/QuickFacts';
import { AboutMe } from './components/AboutMe';
import { Timeline } from './components/Timeline';
import { CommunityAchievements } from './components/CommunityAchievements';
import { Hobbies } from './components/Hobbies';
import { Portfolio } from './components/Portfolio';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      {/* Main Container - 12 column grid for desktop */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-16">
        <Hero />
        <QuickFacts />
        <AboutMe />
        <Timeline />
        <CommunityAchievements />
        <Hobbies />
        <Portfolio />
        <Gallery />
        <Contact />
      </div>
    </div>
  );
}
