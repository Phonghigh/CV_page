import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { TimelineItem } from './ui/TimelineItem';
import { Briefcase, GraduationCap, Code, Award } from 'lucide-react';

export function Timeline() {
  const items = [
    {
      icon: <Briefcase className="w-5 h-5" />,
      title: 'Fresher Backend Developer',
      period: 'Current',
      isCurrent: true,
      points: [
        'Building and maintaining backend services',
        'Collaborating with cross-functional teams'
      ]
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: 'University of Information Technology (UIT) – 4th Year Student',
      period: '2021 - Present',
      isCurrent: true,
      points: [
        'Majoring in Information Technology',
        'Focus on backend development and system design'
      ]
    },
    {
      icon: <Code className="w-5 h-5" />,
      title: '[Add Your Experience]',
      period: 'YYYY - YYYY',
      isCurrent: false,
      points: [
        'Add your experience details here',
        'Describe your role and achievements'
      ]
    },
    {
      icon: <Award className="w-5 h-5" />,
      title: '[Add Your Achievement]',
      period: 'YYYY',
      isCurrent: false,
      points: [
        'Add achievement description',
        'Share relevant details'
      ]
    }
  ];

  return (
    <section className="py-12">
      <SectionTitle>Experience & Education</SectionTitle>
      <div className="space-y-6">
        {items.map((item, index) => (
          <TimelineItem
            key={index}
            icon={item.icon}
            title={item.title}
            period={item.period}
            isCurrent={item.isCurrent}
            points={item.points}
          />
        ))}
      </div>
    </section>
  );
}
