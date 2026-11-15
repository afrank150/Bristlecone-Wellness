import React from 'react';
import { Calendar, ArrowDown, Sparkles, ShieldCheck, HeartHandshake } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export default function Hero() {
  return (
    <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-stone-900">
      {/* Background Image with Organic Warm Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/images/2025_bristleconebranding-201.jpg"
          alt="Bristlecone Wellness Clinic Space"
          className="w-full h-full object-cover object-center scale-105 filter brightness-[0.78] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-900/70 to-stone-900/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-black/30" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center sm:text-left">
        <div className="max-w-3xl">
          {/* Eyebrow badge */}
          <div className="inline-flex items-center gap-2 bg-[#2a5740]/80 backdrop-blur-md text-[#d5be9f] border border-emerald-500/30 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#d5be9f]" />
            <span>Acupuncture & Traditional Chinese Medicine • Denver, Colorado</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl text-white font-bold tracking-tight leading-[1.15] mb-6 drop-shadow-md">
            Connect With Your Body’s <span className="text-[#a8d5be]">Innate Ability</span> to Heal
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl text-stone-200 font-normal leading-relaxed mb-8 max-w-2xl">
            Tapping into your body’s natural resilience to transform imbalance into lasting vitality. 
            Personalized, integrative care for chronic pain, digestive health, stress, and whole-body wellness.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
            <a
              href={SITE_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#468966] hover:bg-[#346e50] text-white font-medium px-8 py-3.5 rounded-full text-base shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Calendar className="w-5 h-5 text-emerald-100" />
              <span>Book an Appointment</span>
            </a>

            <a
              href="#about"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/40 hover:border-white text-stone-100 hover:text-white hover:bg-white/10 font-medium px-7 py-3.5 rounded-full text-base transition-all duration-200 backdrop-blur-sm"
            >
              <span>Learn About Our Care</span>
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          {/* Key Credibility Points */}
          <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 text-stone-300 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-[#8dc5a4] shrink-0" />
              <span>Licensed & Board Certified (NCCAOM)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <HeartHandshake className="w-5 h-5 text-[#8dc5a4] shrink-0" />
              <span>Whole-Person, Root-Cause Medicine</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#8dc5a4] shrink-0" />
              <span>Gentle, Sterile Single-Use Needles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
