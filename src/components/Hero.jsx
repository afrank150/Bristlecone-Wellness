import React from 'react';
import { Calendar, ArrowDown, Sparkles, ShieldCheck, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#f7f5ee] via-[#faf8f2] to-[#faf9f5] pt-12 pb-20 sm:pt-16 sm:pb-28">
      {/* Subtle organic background glow */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#94c4a8]/15 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Editorial Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Editorial Eyebrow Label */}
            <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 text-[#2a5740]">
              <span className="w-8 h-[2px] bg-[#468966] rounded-full shrink-0 hidden sm:inline-block" />
              <Sparkles className="w-4 h-4 text-[#346e50] shrink-0" />
              <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#1e3a2c]">
                Acupuncture & Traditional Chinese Medicine <span className="text-[#468966] mx-1 font-normal">•</span> Denver, CO
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#1e3a2c] font-bold tracking-tight leading-[1.12]">
              Connect with your body’s <br className="hidden sm:inline" />
              <span className="italic font-normal font-serif text-[#346e50]">innate ability</span> to heal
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
                <span>NCCAOM Board Certified</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0" />
                <span>5.0 ★ Google Rated (28 Reviews)</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0" />
                <span>Gentle, Sterile Needles</span>
              </div>
            </div>
          </div>

          {/* Right: Signature Showit Arched Image Composition */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              
              {/* Outer decorative arch ring */}
              <div className="absolute -inset-4 rounded-t-full rounded-b-[2.5rem] border-2 border-[#346e50]/20 translate-x-3 translate-y-3 -z-10" />
              
              {/* Soft warm shadow backdrop */}
              <div className="absolute -inset-1 rounded-t-full rounded-b-[2.5rem] bg-[#e6ede8] -z-10" />

              {/* Main Arched Window Photo */}
              <div className="relative rounded-t-full rounded-b-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-stone-100 aspect-[3/4.2]">
                <img
                  src="/assets/images/2025_bristleconebranding-201.jpg"
                  alt="Bristlecone Wellness Clinic Space and Care"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                {/* Floating pill badge at bottom */}
                <div className="absolute bottom-5 left-4 right-4 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-lg border border-stone-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#f0f7f3] flex items-center justify-center text-[#2a5740] shrink-0">
                    <img src="/assets/logo.svg" alt="Pine" className="w-6 h-6 object-contain" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-900 font-display">A Sanctuary for Healing</p>
                    <p className="text-[11px] text-stone-500">Denver, Colorado • Est. 2018</p>
                  </div>
                </div>
              </div>

              {/* Floating circular detail badge top-left */}
              <div className="absolute -top-3 -left-4 sm:-left-6 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white p-2 shadow-xl border border-stone-100 flex flex-col items-center justify-center text-center -rotate-6 animate-pulse">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#346e50]">Master of</span>
                <span className="text-xs sm:text-sm font-bold text-stone-900 font-display">Oriental</span>
                <span className="text-[10px] font-medium text-stone-500">Medicine</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
