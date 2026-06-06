import React, { useState } from 'react';
import { Mail, MapPin, Users } from 'lucide-react';
import { siteContent } from '../../lib/siteContent';

export function FieldWalkInvitationPanel() {
  const { contact } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    farmName: '',
    email: '',
    location: '',
    cropType: '',
    message: ''
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would submit to an API
    window.location.href = `mailto:${siteContent.contactEmail}?subject=Field Walk Request from ${formData.farmName}&body=${encodeURIComponent(
      `Name: ${formData.name}\nFarm: ${formData.farmName}\nEmail: ${formData.email}\nLocation: ${formData.location}\nCrop: ${formData.cropType}\nGoals: ${formData.message}`
    )}`;
  };
  
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white/40 to-[var(--color-bg)]/60">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-serif mb-4 relative inline-block">
            {contact.title}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-20 h-0.5 bg-[var(--color-accent)]" />
          </h2>
          <p className="text-lg max-w-3xl mx-auto text-[var(--color-text)]/80">
            {contact.intro}
          </p>
        </div>
        
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Image and expectations */}
          <div className="relative">
            <div className="relative rounded-sm overflow-hidden shadow-lg group">
              <img 
                src={contact.image} 
                alt="Consultant and grower walking field" 
                className="w-full h-96 object-cover"
              />
              
              {/* Contour lines overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity">
                <div className="contour-lines w-full h-full" />
              </div>
            </div>
            
            <div className="mt-6 bg-white/60 backdrop-blur-sm border border-white/50 rounded-sm p-6">
              <h3 className="text-lg font-serif mb-3 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[var(--color-secondary)]" />
                What to prepare
              </h3>
              <ul className="space-y-2">
                {contact.expectations.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-[var(--color-text)]/80">
                    <span className="bee-icon mt-1 opacity-50" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          {/* Right: Contact form */}
          <div className="relative">
            <div className="bg-white/80 backdrop-blur-sm border border-white/50 rounded-sm p-8 shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {contact.formFields.slice(0, 4).map((field) => (
                    <div key={field.name}>
                      <label htmlFor={field.name} className="block text-sm font-medium text-[var(--color-text)] mb-2">
                        {field.label}
                      </label>
                      <input
                        type={field.type}
                        id={field.name}
                        name={field.name}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white/60 border border-white/50 rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-[var(--color-accent)] text-[var(--color-text)]"
                      />
                    </div>
                  ))}
                </div>
                
                <div>
                  <label htmlFor="cropType" className="block text-sm font-medium text-[var(--color-text)] mb-2">
                    Crop type
                  </label>
                  <input
                    type="text"
                    id="cropType"
                    name="cropType"
                    value={formData.cropType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-white/60 border border-white/50 rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-[var(--color-accent)] text-[var(--color-text)]"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[var(--color-text)] mb-2">
                    Goals or challenges
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-white/60 border border-white/50 rounded-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)]/50 focus:border-[var(--color-accent)] text-[var(--color-text)] resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[var(--color-accent)] hover:bg-[var(--color-accent)]/90 text-white px-8 py-4 rounded-sm transition-all duration-200 font-medium group"
                >
                  <Mail className="w-5 h-5" />
                  {contact.cta}
                  <span className="bee-icon opacity-0 group-hover:opacity-60 transition-opacity ml-2" />
                </button>
              </form>
              
              <div className="mt-6 pt-6 border-t border-white/50">
                <p className="text-sm text-[var(--color-text)]/70 text-center">
                  We'll reply within 2 business days with a proposed time and a short list of questions
                </p>
              </div>
            </div>
            
            {/* Contour lines background */}
            <div className="absolute -top-8 -right-8 w-32 h-32 opacity-10">
              <div className="contour-lines w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}