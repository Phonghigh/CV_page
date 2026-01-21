import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { Card } from './ui/Card';

export function AboutMe() {
  return (
    <section className="py-12">
      <SectionTitle>About Me</SectionTitle>
      <Card>
        <p className="text-gray-700 leading-relaxed">
          I joined <strong>A Better Vietnam</strong> with a genuine desire to learn, connect, and 
          improve my English through meaningful cultural exchange. I believe that building bridges 
          between communities enriches both personal and professional growth. My goal is to make 
          lasting friendships, expand my network, and learn about different cultures and perspectives 
          from people around the world. As a <strong>Seed F12 scholar at Viet Seeds Foundation</strong>, 
          I'm committed to continuous learning and contributing positively to the communities I'm part of. 
          I'm always eager to share experiences, collaborate on interesting projects, and grow alongside 
          like-minded individuals.
        </p>
      </Card>
    </section>
  );
}
