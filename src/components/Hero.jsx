import React from 'react';
import { Calendar, ArrowDown, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';
import { useReviewsSummary } from '../hooks/useReviewsSummary';

export default function Hero() {
  const reviewsSummary = useReviewsSummary();
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f7f5ee] via-[#faf8f2] to-[#faf9f5] pt-12 pb-20 sm:pt-16 sm:pb-28">
      {/* Subtle organic background glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#94c4a8]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Editorial Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Editorial Eyebrow Label with Line Divider */}
            <div>
              <p className="inline-block text-sm sm:text-base font-bold tracking-[0.14em] uppercase text-[#1e3a2c] pb-3.5 border-b border-[#346e50]/40">
                Acupuncture & Traditional Chinese Medicine <span className="text-[#468966] mx-1 font-normal">•</span> Denver, CO
              </p>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1e3a2c] font-bold tracking-tight leading-[1.12]">
              Connect with your body’s <span className="italic font-normal font-serif text-[#346e50] whitespace-nowrap">innate ability</span> <span className="whitespace-nowrap">to heal</span>
            </h1>

            {/* Subheading */}
            <p className="text-stone-600 text-base sm:text-lg sm:leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              Tapping into your body’s natural resilience to transform chronic pain and imbalance into lasting vitality. 
              Personalized, root-cause healing in a serene Northwest Denver clinic.
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={SITE_INFO.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#2a5740] hover:bg-[#1e3a2c] text-white font-medium px-8 py-4 rounded-full text-sm sm:text-base shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4 text-emerald-200" />
                <span>Book Your First Visit</span>
              </a>

              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-stone-300 hover:border-stone-400 text-stone-700 hover:text-stone-900 bg-white/80 hover:bg-white font-medium px-7 py-4 rounded-full text-sm sm:text-base transition-all duration-200 shadow-sm"
              >
                <span>Explore Our Care</span>
                <ArrowDown className="w-4 h-4 text-stone-500" />
              </a>
            </div>

            {/* Credibility Pills Bar */}
            <div className="pt-6 border-t border-stone-200/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-stone-600 text-xs sm:text-sm">
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0" />
                <span>NCBAHM Board Certified</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0" />
                <span>{reviewsSummary.rating.toFixed(1)} ★ Google Rated ({reviewsSummary.reviewCount} Reviews)</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0" />
                <span>Gentle, Sterile Needles</span>
              </div>
            </div>
          </div>

          {/* Right: Layered Editorial Photo Collage */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] pb-6 pr-4 sm:pr-0">
              
              {/* Offset arched frame outline */}
              <div className="absolute -inset-3 rounded-t-full rounded-b-[2.25rem] border-2 border-[#2a5740]/20 translate-x-3 translate-y-3 -z-10" />

              {/* Soft tilted arched background layer for depth */}
              <div className="absolute inset-0 rounded-t-full rounded-b-[2.25rem] bg-[#e4ede7] -rotate-2 -z-10 translate-x-2 translate-y-2" />
              
              {/* Main Primary Image: Acupuncture in action */}
              <div className="relative rounded-t-full rounded-b-[2rem] overflow-hidden isolate [transform:translateZ(0)] shadow-2xl border-4 border-white bg-stone-100 aspect-[3/3.9]">
                <img
                  src="/assets/images/2025_bristleconebranding-223.jpg"
                  alt="Acupuncture treatment at Bristlecone Wellness"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50 pointer-events-none" />
              </div>

              {/* Overlapping Secondary Image: Serene Clinic Space */}
              <div className="absolute -bottom-6 -left-6 sm:-left-8 w-44 sm:w-52 h-44 sm:h-52 rounded-3xl overflow-hidden isolate [transform:translateZ(0)] shadow-2xl border-4 border-white bg-stone-100 z-10 group">
                <img
                  src="/assets/images/2025_bristleconebranding-201.jpg"
                  alt="Serene clinic space"
                  className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Grounded Bottom-Right Botanical Seal (keeps the top arch curve clean) */}
              <div className="absolute -bottom-3 right-3 sm:right-5 bg-[#faf9f5]/95 backdrop-blur-md pl-3 pr-4 py-2.5 rounded-full shadow-lg border border-[#2a5740]/15 flex items-center gap-2.5 z-20">
                <div className="w-8 h-8 rounded-full bg-[#e4ede7] flex items-center justify-center shrink-0">
                  <img src="/assets/logo.svg" alt="Bristlecone Pine" className="w-5 h-5 object-contain" />
                </div>
                <div className="text-left">
                  <p className="font-display text-xs font-bold text-[#1e3a2c] leading-none">Denver, CO</p>
                  <p className="text-[10px] uppercase tracking-[0.15em] text-[#346e50] font-semibold mt-1">Est. 2018</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
