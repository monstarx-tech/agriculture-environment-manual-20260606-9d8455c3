import React from 'react';
import { Compass, Eye, Target, Pencil } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function SeasonalGridProcess() {
  const { seasonalProcess } = siteContent;
  
  const seasonIcons = {
    Spring: Compass,
    Summer: Eye,
    Harvest: Target,
    Winter: Pencil
  };
  
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section header with visual hook */}
        <div className="relative mb-16">
          <div className="arrow-element">
            <h2 className="text-3xl md:text-5xl font-serif mb-6">
              {seasonalProcess.title}
            </h2>
          </div>
          <p className="text-lg max-w-2xl text-[var(--color-text)]/80">
            {seasonalProcess.intro}
          </p>
          
          {/* Contour lines background */}
          <div className="absolute -top-16 -right-16 w-32 h-32 opacity-10">
            <div className="contour-lines w-full h-full" />
          </div>
        </div>
        
        {/* Seasonal grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {seasonalProcess.seasons.map((season) => {
            const Icon = seasonIcons[season.name as keyof typeof seasonIcons];
            return (
              <div key={season.name} className="relative group">
                {/* Card styling */}
                <div className="bg-white/40 backdrop-blur-sm border border-white/50 rounded-sm p-6 hover:bg-white/60 transition-all duration-300">
                  {/* Season icon and name */}
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-[var(--color-secondary)]/10 rounded-sm">
                      <Icon className="w-5 h-5 text-[var(--color-secondary)]" />
                    </div>
                    <h3 className="text-xl font-serif">{season.name}</h3>
                  </div>
                  
                  {/* Headline */}
                  <h4 className="text-lg font-semibold mb-3 text-[var(--color-text)]">
                    {season.headline}
                  </h4>
                  
                  {/* Description */}
                  <p className="text-sm leading-relaxed text-[var(--color-text)]/80 mb-4">
                    {season.description}
                  </p>
                  
                  {/* Image */}
                  <div className="overflow-hidden rounded-sm">
                    <img 
                      src={season.image} 
                      alt={`${season.name} process`} 
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Bee icon accent */}
                  <div className="mt-4 flex justify-end">
                    <span className="bee-icon opacity-30 group-hover:opacity-60 transition-opacity" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}