import React from 'react';
import { CheckCircle2, Trees, UserRound } from 'lucide-react';
import { ABOUT_BRISTLECONE, PRACTITIONER_BIO, SITE_INFO } from '../data/siteContent';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20 lg:space-y-28">
        
        {/* PART 1: The Bristlecone Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Content (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-[#346e50] text-xs sm:text-sm font-bold tracking-wider uppercase">
              <Trees className="w-4 h-4 text-[#468966]" />
              <span>Ancient Wisdom & Modern Resilience</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight">
              {ABOUT_BRISTLECONE.title}
            </h2>

            <div className="space-y-4 text-stone-700 text-base sm:text-lg leading-relaxed font-normal">
              {ABOUT_BRISTLECONE.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Callout Box with Bristlecone Pine Photo */}
            <div className="pt-2">
              <div className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200/80 shadow-sm flex items-start gap-4 sm:gap-5">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden shrink-0 shadow-md border-2 border-white isolate [transform:translateZ(0)] bg-stone-100 group">
                  <img
                    src="/assets/images/bristlecone.jpeg"
                    alt="Ancient Bristlecone Pine tree in Colorado"
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-stone-900 text-base">
                    Ancient Lineage • Proven Results
                  </h4>
                  <p className="text-stone-600 text-sm mt-1 leading-relaxed">
                    Just as bristlecone pines are a symbol of how living organisms have adapted their physiology to withstand harsh conditions and changes in their environment, Traditional Chinese Medicine (TCM) has sustained human vitality for millennia by understanding how changes in our bodies and environments impacts our health and thusly treats the underlying causes not just surface symptoms. TCM focuses on the root AND the branch, and has adapted over the years making it still applicable in today’s world.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Arched Image (Right - visible on desktop, hidden on mobile to avoid vertical photo stacking) */}
          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
              
              {/* Offset arched frame outline */}
              <div className="absolute -inset-3 rounded-t-full rounded-b-[2rem] border-2 border-[#2a5740]/25 translate-x-4 translate-y-4 -z-10" />
              
              {/* Soft organic tinted backdrop */}
              <div className="absolute -inset-1 rounded-t-full rounded-b-[2rem] bg-[#e3ece6] -z-10" />

              {/* Arched Photo */}
              <div className="relative rounded-t-full rounded-b-[1.75rem] overflow-hidden isolate [transform:translateZ(0)] shadow-xl border-4 border-white bg-stone-100 aspect-[3/4.2]">
                <img
                  src="/assets/images/2025_bristleconebranding-255.jpg"
                  alt="Acupuncturist caring for patient"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Floating Circular Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-full shadow-lg border border-stone-100 w-28 h-28 flex flex-col items-center justify-center text-center">
                <img src="/assets/logo.svg" alt="Tree Emblem" className="w-8 h-8 object-contain mb-0.5" />
                <span className="text-[9px] uppercase font-bold tracking-widest text-[#2a5740]">Resilience</span>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: Meet Corinne Lohss - Signature Showit Arched Feature */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 lg:p-16 shadow-sm border border-stone-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            {/* Arched Portrait Column */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[320px] sm:max-w-[360px]">
                
                {/* Secondary arched decorative backdrop */}
                <div className="absolute -inset-3 rounded-t-full rounded-b-[2.5rem] bg-[#eef4f0] -rotate-2 -z-10" />
                <div className="absolute -inset-3 rounded-t-full rounded-b-[2.5rem] border border-[#346e50]/20 translate-x-3 translate-y-3 -z-10" />

                {/* Arched Portrait Image */}
                <div className="rounded-t-full rounded-b-[2rem] overflow-hidden isolate [transform:translateZ(0)] shadow-lg border-4 border-white bg-stone-100 aspect-[3/4.4]">
                  <img
                    src={PRACTITIONER_BIO.portraitImage}
                    alt="Corinne Lohss, Licensed Acupuncturist"
                    className="w-full h-full object-cover object-top transform hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Subtitle pill beneath portrait */}
                <div className="mt-5 text-center">
                  <h3 className="font-display text-2xl font-bold text-stone-900">
                    {PRACTITIONER_BIO.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#346e50] tracking-wide mt-0.5">
                    {PRACTITIONER_BIO.credentials}
                  </p>
                  <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">
                    {PRACTITIONER_BIO.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Bio Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase">
                <UserRound className="w-4 h-4" />
                <span>Meet Your Practitioner</span>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight leading-tight">
                Empathetic, Root-Cause Care <br className="hidden sm:inline" />
                <span className="italic font-normal font-serif text-[#346e50]">tailored to you</span>
              </h3>

              <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
                {PRACTITIONER_BIO.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Rounded Credential Tags */}
              <div className="pt-4 border-t border-stone-100 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
                  Credentials & Clinical Background
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-stone-700">
                  {PRACTITIONER_BIO.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-start gap-2 bg-[#faf9f5] p-2.5 rounded-xl border border-stone-200/60">
                      <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <a
                  href={SITE_INFO.appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-sm font-medium px-7 py-3.5 rounded-full shadow transition"
                >
                  <span>Book an Initial Session with Corinne</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
