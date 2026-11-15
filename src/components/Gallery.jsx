import React from 'react';
import { Camera } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/siteContent';

export default function Gallery() {
  return (
    <section className="py-20 sm:py-24 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <Camera className="w-4 h-4" />
            <span>Clinic & Treatment Space</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-3">
            A Peaceful Sanctuary for Healing
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Take a look inside our Northwest Denver practice, where comfort, cleanliness, and clinical excellence meet.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 bg-stone-200 h-72 sm:h-80"
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <p className="text-xs sm:text-sm font-medium tracking-wide leading-snug drop-shadow-sm">
                  {img.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
