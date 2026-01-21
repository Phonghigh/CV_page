import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { ProjectCard } from './ui/ProjectCard';
import { Plus } from 'lucide-react';

export function Portfolio() {
  const projects = [
    {
      title: 'Project Title',
      description: 'A comprehensive description of your project goes here. Explain what problem it solves and what technologies you used to build it.',
      tags: ['React', 'Node.js', 'MongoDB', 'REST API']
    },
    {
      title: 'Project Title',
      description: 'A comprehensive description of your project goes here. Explain what problem it solves and what technologies you used to build it.',
      tags: ['Python', 'FastAPI', 'PostgreSQL', 'Docker']
    },
    {
      title: 'Project Title',
      description: 'A comprehensive description of your project goes here. Explain what problem it solves and what technologies you used to build it.',
      tags: ['TypeScript', 'Express', 'MySQL', 'AWS']
    }
  ];

  return (
    <section className="py-12">
      <SectionTitle>Portfolio</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <ProjectCard
            key={index}
            title={project.title}
            description={project.description}
            tags={project.tags}
          />
        ))}
        <div className="bg-gray-50 border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[320px] hover:border-teal-400 hover:bg-teal-50/30 transition-colors cursor-pointer">
          <Plus className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-500 font-medium">Add project</p>
        </div>
      </div>
    </section>
  );
}
