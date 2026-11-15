import React, { useState } from 'react';
import { Play, X, Check, Sparkles, Layers, ArrowRight } from 'lucide-react';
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
            <Layers className="w-4 h-4" />
            <span>Holistic Treatment Modalities</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Traditional Modalities for Complete Well-Being
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Traditional Chinese Medicine utilizes a comprehensive spectrum of therapies. 
            Depending on your specific pattern, treatments seamlessly integrate needling, suction, heat, bodywork, and herbal medicine.
          </p>
        </div>

        {/* Modalities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {MODALITIES.map((item) => (
            <div
              key={item.id}
              className="group flex flex-col bg-[#faf9f5] rounded-2xl overflow-hidden border border-stone-200/80 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300"
            >
              {/* Image Container with Badge & Video trigger if present */}
              <div className="relative h-48 w-full overflow-hidden bg-stone-200">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-stone-800 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm">
                  {item.badge}
                </span>

                {item.video && (
                  <button
                    onClick={() => setActiveVideo(item.video)}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#2a5740]/90 hover:bg-[#1e3a2c] text-white text-xs font-medium px-2.5 py-1.5 rounded-full shadow-md backdrop-blur-sm transition"
                    title="Watch clinical demonstration video"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Clip</span>
                  </button>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-[#2a5740] transition-colors mb-2">
                    {item.name}
                  </h3>
                  <p className="text-stone-600 text-sm leading-relaxed mb-4">
                    {item.shortDesc}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs">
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
                    className="text-stone-500 hover:text-stone-800 transition"
                  >
                    Schedule
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clinical Video Showcase Banner */}
        <div className="mt-16 bg-[#f0f7f3] rounded-3xl p-6 sm:p-10 border border-emerald-100 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <span className="text-xs uppercase font-bold tracking-wider text-[#346e50]">
              See The Practice in Action
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900">
              Curious what a treatment looks like?
            </h3>
            <p className="text-stone-600 text-sm max-w-xl">
              Watch authentic video footage inside our clinic showing acupuncture, cupping, and restorative bodywork.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              onClick={() => setActiveVideo('/assets/videos/acupuncture.mp4')}
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-800 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full border border-stone-200 shadow-sm transition"
            >
              <Play className="w-3.5 h-3.5 text-[#346e50] fill-current" />
              <span>Acupuncture</span>
            </button>
            <button
              onClick={() => setActiveVideo('/assets/videos/cupping.mp4')}
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-800 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full border border-stone-200 shadow-sm transition"
            >
              <Play className="w-3.5 h-3.5 text-[#346e50] fill-current" />
              <span>Cupping</span>
            </button>
            <button
              onClick={() => setActiveVideo('/assets/videos/clientwork.mp4')}
              className="inline-flex items-center gap-2 bg-white hover:bg-stone-50 text-stone-800 text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full border border-stone-200 shadow-sm transition"
            >
              <Play className="w-3.5 h-3.5 text-[#346e50] fill-current" />
              <span>Bodywork</span>
            </button>
          </div>
        </div>

      </div>

      {/* Video Modal Player */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-black rounded-2xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black transition"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>
            <video
              src={activeVideo}
              controls
              autoPlay
              className="w-full max-h-[75vh] object-contain"
            />
          </div>
        </div>
      )}

      {/* Modality Details Modal */}
      {selectedModality && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200">
            <button
              onClick={() => setSelectedModality(null)}
              className="absolute top-4 right-4 p-2 rounded-full text-stone-500 hover:bg-stone-100 transition"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#346e50] bg-emerald-50 px-2.5 py-0.5 rounded-full">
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
                className="inline-flex items-center gap-1.5 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow transition"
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
