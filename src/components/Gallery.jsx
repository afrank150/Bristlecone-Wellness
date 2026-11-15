import React from 'react';
import { Camera, Sparkles } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/siteContent';

// Showit-inspired arched and organic frame styles for each image
const FRAME_STYLES = [
  'rounded-t-full rounded-b-[2rem]', // Classic Roman Arch
  'rounded-tl-[120px] rounded-br-[120px] rounded-tr-[2rem] rounded-bl-[2rem]', // Organic Asymmetrical Curve
  'rounded-full', // Soft Capsule Pill
  'rounded-tr-[120px] rounded-bl-[120px] rounded-tl-[2rem] rounded-br-[2rem]', // Mirrored Organic Curve
  'rounded-t-[130px] rounded-b-[2.5rem]', // Cathedral Arch
  'rounded-t-full rounded-b-[2rem]', // Classic Roman Arch
];

export default function Gallery() {
  return (
    <section className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-4 h-4" />
            <span>The Clinical Experience</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1e3a2c] font-bold tracking-tight mb-3">
            A Peaceful <span className="italic font-normal font-serif text-[#346e50]">Sanctuary</span> for Healing
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Take a look inside our Northwest Denver practice, where comfort, cleanliness, and clinical excellence meet.
          </p>
        </div>

        {/* Gallery with Alternating Arched & Rounded Frames */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {GALLERY_IMAGES.map((img, index) => {
            const frameShape = FRAME_STYLES[index % FRAME_STYLES.length];
            return (
              <div key={index} className="flex flex-col items-center group">
                <div className="relative w-full max-w-[340px]">
                  
                  {/* Subtle offset outline frame */}
                  <div
                    className={`absolute -inset-2.5 ${frameShape} border border-[#2a5740]/20 translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300 -z-10`}
                  />

                  {/* Arched image container */}
                  <div
                    className={`relative w-full h-80 sm:h-96 ${frameShape} overflow-hidden shadow-md group-hover:shadow-xl transition-all duration-500 border-4 border-white bg-stone-100`}
                  >
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>
                </div>

                {/* Caption below */}
                <p className="mt-4 text-center text-xs sm:text-sm font-medium text-stone-700 tracking-wide max-w-xs">
                  {img.caption}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
