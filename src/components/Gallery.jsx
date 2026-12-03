import React, { useState, useEffect } from 'react';
import { Home, Play, X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_IMAGES } from '../data/siteContent';

// Subtle organic rotations to create a natural, curated photo board aesthetic
const BOARD_ROTATIONS = [
  'lg:-rotate-1',
  'lg:rotate-1',
  'lg:-rotate-1.5',
  'lg:rotate-1',
  'lg:-rotate-1',
  'lg:rotate-1.5',
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const activeItem = activeIndex !== null ? GALLERY_IMAGES[activeIndex] : null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : GALLERY_IMAGES.length - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev < GALLERY_IMAGES.length - 1 ? prev + 1 : 0));
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  return (
    <section id="experience" className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-18">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <Home className="w-4 h-4" />
            <span>The Clinical Experience</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1e3a2c] font-bold tracking-tight mb-3">
            A Peaceful <span className="italic font-normal font-serif text-[#346e50]">Sanctuary</span> for Healing
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Take a look inside our Northwest Denver practice, where comfort, cleanliness, and clinical excellence are grounded in warmth, empathy, and community.
          </p>
        </div>

        {/* Editorial Photo Board Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start">
          {GALLERY_IMAGES.map((item, index) => {
            const rotationClass = BOARD_ROTATIONS[index % BOARD_ROTATIONS.length];
            const isLandscape = item.aspect === 'landscape';

            return (
              <div
                key={item.id || index}
                onClick={() => setActiveIndex(index)}
                className={`group cursor-pointer bg-white p-3 sm:p-3.5 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-300 border border-stone-200/80 ${rotationClass} hover:rotate-0 hover:-translate-y-2`}
              >
                <div
                  className={`relative w-full rounded-[1.35rem] overflow-hidden isolate [transform:translateZ(0)] bg-stone-100 ${
                    isLandscape ? 'aspect-[4/3]' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 will-change-transform"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  {/* Video Play Overlay */}
                  {item.type === 'video' && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/95 text-[#1e3a2c] flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-6 h-6 fill-current ml-0.5 text-[#2a5740]" />
                      </div>
                      <div className="absolute bottom-3 left-3 bg-[#1e3a2c]/85 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md">
                        <Play className="w-3 h-3 fill-current" />
                        <span>Clinical Session in Motion</span>
                      </div>
                    </div>
                  )}

                  {/* Photo Expand Hover Indicator */}
                  {item.type !== 'video' && (
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 backdrop-blur-sm p-2 rounded-full text-stone-700 shadow-md">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox / Video Modal */}
      {activeIndex !== null && activeItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setActiveIndex(null)}
        >
          <div 
            className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute -top-12 right-0 sm:top-4 sm:right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition shadow-lg"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Prev Button */}
            <button
              onClick={handlePrev}
              className="absolute left-2 sm:-left-14 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition shadow-lg"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNext}
              className="absolute right-2 sm:-right-14 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black text-white transition shadow-lg"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Content Display */}
            {activeItem.type === 'video' ? (
              <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl bg-black border border-white/10">
                <video
                  src={activeItem.video}
                  controls
                  controlsList="nodownload"
                  onContextMenu={(e) => e.preventDefault()}
                  autoPlay
                  className="w-full max-h-[78vh] object-contain"
                />
              </div>
            ) : (
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-stone-900 border border-white/10">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="w-full max-h-[82vh] object-contain"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}