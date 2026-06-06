import React from 'react';
import { ArrowRight, Bug } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function HeroFieldEdgeEditorial() {
  const { hero } = siteContent;
  
  return (
    <section className="relative min-h-screen flex items-center justify-start">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={hero.image} 
          alt="Vineyard with wildflower field edge" 
          className="w-full h-full object-cover brightness-90"
        />
        {/* Subtle gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-transparent" />
      </div>
      
      {/* Contour lines visual hook */}
      <div className="absolute inset-0 z-10">
        <div className="contour-lines" />
      </div>
      
      {/* Narrow left-aligned content column */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-md lg:max-w-lg">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-tight mb-6 text-white drop-shadow-lg">
            {hero.headline}
          </h1>
          
          <p className="text-lg md:text-xl mb-8 text-white/90 leading-relaxed">
            {hero.subheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="inline-flex items-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 text-white px-6 py-3 rounded-sm transition-all duration-200 font-medium group">
              {hero.primaryCta}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button className="text-white/90 hover:text-white transition-colors duration-200 underline-offset-4 hover:underline">
              {hero.secondaryCta}
            </button>
          </div>
        </div>
      </div>
      
      {/* Floating metric card */}
      <div className="absolute bottom-8 right-8 z-20">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm p-4 max-w-xs">
          <div className="flex items-start gap-3">
            <Bug className="w-5 h-5 text-[var(--color-accent)] mt-1" />
            <div>
              <p className="text-white text-sm">{hero.metric}</p>
              <p className="text-white/70 text-xs mt-1">Ridgecrest Vineyard, Year 2</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Image caption */}
      <div className="absolute bottom-4 left-8 z-20">
        <p className="text-white/70 text-xs italic">
          {hero.imageCaption}
        </p>
      </div>
      
      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ArrowRight className="w-5 h-5 text-white rotate-90" />
      </div>
    </section>
  );
}