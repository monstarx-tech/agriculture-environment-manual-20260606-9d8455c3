import React from 'react';
import { MapPin, Layers, Sprout, LineChart, GraduationCap } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function LayersOfTheFarmDiagram() {
  const { services } = siteContent;
  
  const serviceIcons = {
    "Field assessment": MapPin,
    "Habitat blueprint": Layers,
    "Planting and sourcing": Sprout,
    "Monitoring & reporting": LineChart,
    "Staff training": GraduationCap
  };
  
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white/40">
      <div className="max-w-6xl mx-auto">
        {/* Section header with arrow element */}
        <div className="relative mb-16">
          <div className="arrow-element">
            <h2 className="text-3xl md:text-5xl font-serif mb-6">
              {services.title}
            </h2>
          </div>
          <p className="text-lg max-w-3xl text-[var(--color-text)]/80">
            {services.intro}
          </p>
        </div>
        
        {/* Layout: diagram on left, services on right on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Diagram image */}
          <div className="relative group">
            <div className="relative">
              <img 
                src={services.diagramImage} 
                alt={services.diagramCaption} 
                className="w-full h-auto rounded-sm shadow-lg"
              />
              <p className="mt-4 text-sm text-[var(--color-text)]/70">
                {services.diagramCaption}
              </p>
            </div>
            
            {/* Contour lines overlay */}
            <div className="absolute -bottom-8 -right-8 w-32 h-32 opacity-10 group-hover:opacity-20 transition-opacity">
              <div className="contour-lines w-full h-full" />
            </div>
          </div>
          
          {/* Services list */}
          <div className="space-y-6">
            {services.layers.map((layer) => {
              const Icon = serviceIcons[layer.title as keyof typeof serviceIcons];
              return (
                <div 
                  key={layer.number} 
                  className="relative group hover:translate-x-2 transition-transform duration-300"
                >
                  {/* Card styling */}
                  <div className="bg-white/60 backdrop-blur-sm border border-white/50 rounded-sm p-6 hover:bg-white/80 transition-all duration-300">
                    <div className="flex items-start gap-4">
                      {/* Numbered circle */}
                      <div className="flex-shrink-0 w-10 h-10 bg-[var(--color-accent)]/10 rounded-full flex items-center justify-center">
                        <span className="text-lg font-serif text-[var(--color-accent)]">
                          {layer.number}
                        </span>
                      </div>
                      
                      <div className="flex-1">
                        {/* Title with icon */}
                        <div className="flex items-center gap-2 mb-2">
                          {Icon && <Icon className="w-4 h-4 text-[var(--color-secondary)]" />}
                          <h3 className="text-xl font-serif">
                            {layer.title}
                          </h3>
                        </div>
                        
                        {/* Description */}
                        <p className="text-sm leading-relaxed text-[var(--color-text)]/80">
                          {layer.description}
                        </p>
                      </div>
                    </div>
                    
                    {/* Bee icon accent */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-30 transition-opacity">
                      <span className="bee-icon" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}