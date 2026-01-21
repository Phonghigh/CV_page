import React from 'react';
import { Button } from './ui/Button';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="py-16 md:py-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
        {/* Text Content */}
        <div className="md:col-span-7 order-2 md:order-1">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
            Hi, I'm Bùi Thanh Phong
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-6">
            Final-year IT student at UIT • Fresher Backend Developer
          </p>
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl">
            I'm a 22-year-old fourth-year student at the University of Information Technology (UIT), 
            currently working as a fresher backend developer. Passionate about building scalable 
            solutions and continuously learning new technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="primary">View Portfolio</Button>
            <Button variant="secondary">Contact</Button>
          </div>
        </div>

        {/* Profile Photo */}
        <div className="md:col-span-5 order-1 md:order-2 flex justify-center md:justify-end">
          <div className="relative w-64 h-64 md:w-80 md:h-80 bg-gray-100 rounded-3xl flex items-center justify-center border-2 border-gray-200">
            <span className="text-gray-400 font-medium">Replace image</span>
          </div>
        </div>
      </div>
    </section>
  );
}
