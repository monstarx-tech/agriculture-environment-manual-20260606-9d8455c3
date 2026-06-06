import React from 'react';
import { Award, Users } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function FieldNotesTrustBand() {
  const { credentials } = siteContent;
  
  return (
    <section className="py-24 bg-[var(--color-bg)] border-y border-white/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          {/* Left: Experience text */}
          <div className="relative">
            <div className="arrow-element">
              <h2 className="text-2xl md:text-3xl font-serif mb-4">
                {credentials.title}
              </h2>
            </div>
            <p className="text-[var(--color-text)]/80 leading-relaxed">
              {credentials.intro}
            </p>
            
            {/* Contour lines background */}
            <div className="absolute -top-8 -right-8 w-24 h-24 opacity-10">
              <div className="contour-lines w-full h-full" />
            </div>
          </div>
          
          {/* Center: Badges */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {credentials.badges.map((badge, index) => (
                <div key={index} className="relative group">
                  <div className="bg-white/60 backdrop-blur-sm border border-white/50 rounded-sm p-4 text-center hover:bg-white/80 transition-all duration-300">
                    <Award className="w-6 h-6 text-[var(--color-secondary)] mx-auto mb-2 opacity-80" />
                    <p className="text-sm font-medium text-[var(--color-text)]">
                      {badge}
                    </p>
                  </div>
                  
                  {/* Bee icon on hover */}
                  <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-40 transition-opacity">
                    <span className="bee-icon" />
                  </div>
                </div>
              ))}
            </div>
            
            {/* Background contour lines */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 opacity-10">
              <div className="contour-lines w-full h-full" />
            </div>
          </div>
          
          {/* Right: Team profiles */}
          <div className="space-y-6">
            {credentials.team.map((member, index) => (
              <div key={member.name} className="flex items-center gap-4 group">
                <div className="relative flex-shrink-0">
                  <img 
                    src={credentials.teamImages[index]} 
                    alt={`${member.name} portrait`} 
                    className="w-16 h-16 rounded-full object-cover border-2 border-white/60" 
                  />
                  
                  {/* Contour lines behind portrait */}
                  <div className="absolute inset-0 -z-10 w-20 h-20 -top-2 -left-2 opacity-0 group-hover:opacity-10 transition-opacity">
                    <div className="contour-lines w-full h-full" />
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="w-4 h-4 text-[var(--color-secondary)] opacity-70" />
                    <h3 className="text-lg font-serif">
                      {member.name}
                    </h3>
                  </div>
                  <p className="text-sm text-[var(--color-text)]/80">
                    {member.credential}
                  </p>
                  <p className="text-xs text-[var(--color-text)]/60">
                    {member.role}
                  </p>
                </div>
                
                {/* Bee icon accent */}
                <div className="opacity-0 group-hover:opacity-30 transition-opacity">
                  <span className="bee-icon" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}