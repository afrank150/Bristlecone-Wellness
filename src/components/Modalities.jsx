import React, { useState } from 'react';
import { Play, X, Sparkles, Sun, ArrowRight } from 'lucide-react';
import { MODALITIES, SITE_INFO } from '../data/siteContent';

export default function Modalities() {
  const [activeVideo, setActiveVideo] = useState(null);
  const [selectedModality, setSelectedModality] = useState(null);

  return (
    <section id="modalities" className="py-20 sm:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <Sun className="w-4 h-4" />
            <span>Holistic Treatment Modalities</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Traditional Modalities for <span className="italic font-normal font-serif text-[#346e50]">Complete Well-Being</span>
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Traditional Chinese Medicine utilizes a comprehensive spectrum of therapies. 
            Depending on your specific pattern, treatments seamlessly integrate needling, cupping, heat, bodywork, and botanical medicine.
          </p>
        </div>

        {/* Modalities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8">
          {MODALITIES.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col bg-[#faf9f5] rounded-3xl p-3.5 pb-6 border border-stone-200/90 hover:border-emerald-300 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
            >
              {/* Rounded Square Image Frame */}
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden isolate [transform:translateZ(0)] bg-stone-100 mb-4 border border-stone-200/60">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity pointer-events-none" />

                {item.video && (
                  <button
                    onClick={() => setActiveVideo(item.video)}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#2a5740]/90 hover:bg-[#1e3a2c] text-white text-[11px] font-medium px-3 py-1.5 rounded-full shadow-md backdrop-blur-sm transition"
                    title="Watch clinical demonstration video"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Clip</span>
                  </button>
                )}
              </div>

              {/* Card Body */}
              <div className="px-3 flex-1 flex flex-col justify-between text-center">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-[#2a5740] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/70 flex items-center justify-between text-xs">
                  <button
                    onClick={() => setSelectedModality(item)}
                    className="text-[#346e50] font-semibold hover:text-[#1e3a2c] flex items-center gap-1 transition"
                  >
                    <span>Read Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <a
                    href={SITE_INFO.appointmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-stone-500 hover:text-stone-900 font-medium transition"
                  >
                    Schedule
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/10">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-black transition"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={activeVideo}
              controls
              controlsList="nodownload"
              onContextMenu={(e) => e.preventDefault()}
              autoPlay
              className="w-full max-h-[75vh] object-contain"
            />
          </div>
        </div>
      )}

      {/* Modality Details Modal */}
      {selectedModality && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-[2.5rem] p-7 sm:p-9 shadow-2xl border border-stone-200">
            <button
              onClick={() => setSelectedModality(null)}
              className="absolute top-5 right-5 p-2 rounded-full text-stone-500 hover:bg-stone-100 transition"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#346e50] bg-emerald-50 px-3 py-1 rounded-full">
                {selectedModality.badge}
              </span>
            </div>

            <h3 className="font-display text-2xl font-bold text-stone-900 mb-4">
              {selectedModality.name}
            </h3>

            <p className="text-stone-700 text-sm sm:text-base leading-relaxed mb-6">
              {selectedModality.fullDesc}
            </p>

            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <button
                onClick={() => setSelectedModality(null)}
                className="text-stone-600 hover:text-stone-900 text-sm font-medium"
              >
                Close
              </button>
              <a
                href={SITE_INFO.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-sm font-medium px-6 py-3 rounded-full shadow transition"
              >
                <span>Schedule This Modality</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
