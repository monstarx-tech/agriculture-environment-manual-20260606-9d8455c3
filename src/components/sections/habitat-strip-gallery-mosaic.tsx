import React from 'react';
import { Filter } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function HabitatStripGalleryMosaic() {
  const { gallery } = siteContent;
  
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-bg)]/70">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif mb-6 relative inline-block">
            {gallery.title}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-[var(--color-accent)]" />
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-[var(--color-text)]/80">
            {gallery.intro}
          </p>
        </div>
        
        {/* Filter chips (static) */}
        <div className="flex justify-center gap-2 mb-8">
          <button className="px-4 py-2 bg-[var(--color-accent)]/10 text-[var(--color-text)] text-sm rounded-sm hover:bg-[var(--color-accent)]/20 transition-colors">
            Vineyards
          </button>
          <button className="px-4 py-2 bg-[var(--color-secondary)]/10 text-[var(--color-text)] text-sm rounded-sm hover:bg-[var(--color-secondary)]/20 transition-colors">
            Orchards
          </button>
          <button className="px-4 py-2 bg-[var(--color-accent)]/10 text-[var(--color-text)] text-sm rounded-sm hover:bg-[var(--color-accent)]/20 transition-colors">
            Berry rows
          </button>
        </div>
        
        {/* Mosaic grid - responsive layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {gallery.items.map((item, index) => (
            <div key={index} className="group relative overflow-hidden rounded-sm">
              <img 
                src={item.image} 
                alt={item.caption} 
                className="w-full h-80 md:h-96 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                <p className="text-white text-sm">
                  {item.caption}
                </p>
              </div>
              
              {/* Contour lines overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                <div className="contour-lines w-full h-full" />
              </div>
              
              {/* Bee icon for some items */}
              {index % 2 === 0 && (
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-40 transition-opacity">
                  <span className="bee-icon" />
                </div>
              )}
            </div>
          ))}
        </div>
        
        {/* Mobile scroll indicator */}
        <div className="md:hidden mt-8 text-center">
          <p className="text-sm text-[var(--color-text)]/70">
            Scroll to see more →
          </p>
        </div>
      </div>
    </section>
  );
}