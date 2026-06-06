import React from 'react';
import { Quote, ChevronRight } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function BeforeAfterRidgeLayout() {
  const { caseStudy } = siteContent;
  
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-bg)]/50">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif mb-4">
            {caseStudy.farmName}
          </h2>
          <p className="text-lg text-[var(--color-text)]/80">
            {caseStudy.location} • {caseStudy.crop}
          </p>
        </div>
        
        {/* Before/After ridge layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Before side */}
          <div className="relative">
            <div className="relative group">
              <div className="absolute -top-4 -left-4 z-10">
                <span className="inline-block bg-[var(--color-accent)] text-white px-3 py-1 text-sm font-medium rounded-sm">
                  Before
                </span>
              </div>
              
              <img 
                src={caseStudy.beforeImage} 
                alt="Before: bare grass strips" 
                className="w-full h-80 object-cover rounded-sm"
              />
              
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text)]/80">
                {caseStudy.beforeDescription}
              </p>
              
              {/* Contour lines overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                <div className="contour-lines w-full h-full" />
              </div>
            </div>
          </div>
          
          {/* After side */}
          <div className="relative">
            <div className="relative group">
              <div className="absolute -top-4 -right-4 z-10">
                <span className="inline-block bg-[var(--color-secondary)] text-white px-3 py-1 text-sm font-medium rounded-sm">
                  After
                </span>
              </div>
              
              <img 
                src={caseStudy.afterImage} 
                alt="After: diverse flowering habitat" 
                className="w-full h-80 object-cover rounded-sm"
              />
              
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text)]/80">
                {caseStudy.afterDescription}
              </p>
              
              {/* Bee icon */}
              <div className="absolute bottom-4 right-4 opacity-30 group-hover:opacity-60 transition-opacity">
                <span className="bee-icon" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Metrics band */}
        <div className="bg-white/60 backdrop-blur-sm border border-white/50 rounded-sm p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseStudy.metrics.map((metric, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-[var(--color-accent)]/10 rounded-full mb-3">
                  <ChevronRight className="w-8 h-8 text-[var(--color-accent)]" />
                </div>
                <div className="text-3xl font-serif text-[var(--color-text)] mb-1">
                  {metric.value}
                </div>
                <p className="text-sm text-[var(--color-text)]/70">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Testimonial */}
        <div className="mt-12 bg-white/40 backdrop-blur-sm border border-white/50 rounded-sm p-8">
          <Quote className="w-10 h-10 text-[var(--color-accent)]/50 mb-4" />
          <blockquote className="text-lg italic text-[var(--color-text)]">
            "{caseStudy.testimonial.split('"')[1]}"
          </blockquote>
          <cite className="text-sm text-[var(--color-text)]/70 mt-2 block">
            — {caseStudy.testimonial.split('—')[1]}
          </cite>
        </div>
      </div>
    </section>
  );
}