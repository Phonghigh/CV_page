import React from 'react';
import { SectionTitle } from './ui/SectionTitle';
import { Card } from './ui/Card';
import { IconTextRow } from './ui/IconTextRow';
import { Users, Award, ExternalLink } from 'lucide-react';

export function CommunityAchievements() {
  return (
    <section className="py-12">
      <SectionTitle>Community & Achievements</SectionTitle>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <IconTextRow icon={<Users className="w-6 h-6 text-teal-600" />}>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">A Better Vietnam – Community Member</h3>
              <p className="text-gray-600 text-sm mb-3">
                Actively participating in cultural exchange programs to improve English communication 
                skills and build meaningful connections across diverse communities.
              </p>
              <a href="#" className="text-teal-600 text-sm font-medium inline-flex items-center gap-1 hover:text-teal-700">
                Learn more <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </IconTextRow>
        </Card>

        <Card>
          <IconTextRow icon={<Award className="w-6 h-6 text-teal-600" />}>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Viet Seeds Foundation – Seed F12 Scholar</h3>
              <p className="text-gray-600 text-sm mb-3">
                Recipient of the Seed F12 scholarship, committed to personal development, 
                community service, and contributing to positive social impact in Vietnam.
              </p>
              <a href="#" className="text-teal-600 text-sm font-medium inline-flex items-center gap-1 hover:text-teal-700">
                Learn more <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </IconTextRow>
        </Card>
      </div>
    </section>
  );
}
