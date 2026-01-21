import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { Card } from './ui/Card';
import { IconTextRow } from './ui/IconTextRow';
import { Mail, Linkedin, Github } from 'lucide-react';

export function Contact() {
  return (
    <section className="py-12 pb-20">
      <SectionTitle>Contact</SectionTitle>
      <Card>
        <div className="space-y-6">
          <IconTextRow icon={<Mail className="w-5 h-5 text-teal-600" />}>
            <div>
              <p className="text-sm text-gray-500 mb-1">Email</p>
              <p className="text-gray-900 font-medium">your.email@example.com</p>
            </div>
          </IconTextRow>

          <IconTextRow icon={<Linkedin className="w-5 h-5 text-teal-600" />}>
            <div>
              <p className="text-sm text-gray-500 mb-1">LinkedIn</p>
              <a href="#" className="text-teal-600 font-medium hover:text-teal-700">
                linkedin.com/in/yourprofile
              </a>
            </div>
          </IconTextRow>

          <IconTextRow icon={<Github className="w-5 h-5 text-teal-600" />}>
            <div>
              <p className="text-sm text-gray-500 mb-1">GitHub</p>
              <a href="#" className="text-teal-600 font-medium hover:text-teal-700">
                github.com/yourprofile
              </a>
            </div>
          </IconTextRow>
        </div>
      </Card>

      <div className="text-center mt-16 pt-8 border-t border-gray-200">
        <p className="text-gray-500">Thanks for visiting my page.</p>
      </div>
    </section>
  );
}
