import React from 'react';
import { Award, CheckCircle2, Trees, Sparkles, BookOpen } from 'lucide-react';
import { ABOUT_BRISTLECONE, PRACTITIONER_BIO, SITE_INFO } from '../data/siteContent';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* PART 1: The Bristlecone Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-[#346e50] text-sm font-semibold tracking-wider uppercase">
              <Trees className="w-4 h-4 text-[#468966]" />
              <span>Ancient Wisdom & Modern Resilience</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight">
              {ABOUT_BRISTLECONE.title}
            </h2>

            <div className="space-y-4 text-stone-700 text-base sm:text-lg leading-relaxed">
              {ABOUT_BRISTLECONE.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-sm flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-stone-900 text-base">
                    Ancient Lineage • Proven Results
                  </h4>
                  <p className="text-stone-600 text-sm mt-1">
                    Just as the Bristlecone pine thrives through the harshest Colorado winters, Traditional Chinese Medicine has sustained human vitality for millennia by treating root causes, not just surface symptoms.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative background framing */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#94c4a8]/30 to-[#d5be9f]/40 rounded-3xl -rotate-2 -z-10" />
              <div className="rounded-2xl overflow-hidden shadow-xl border-4 border-white bg-stone-100">
                <img
                  src="/assets/images/2025_bristleconebranding-255.jpg"
                  alt="Acupuncturist providing gentle healing care"
                  className="w-full h-[420px] object-cover object-center"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg border border-stone-200 hidden sm:flex items-center gap-3">
                <img src="/assets/logo.svg" alt="Tree Emblem" className="w-10 h-10 object-contain" />
                <div>
                  <p className="text-xs uppercase font-bold tracking-wider text-[#2a5740]">Symbol of Vitality</p>
                  <p className="text-xs text-stone-500">Rooted in resilience since 2018</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: Meet Corinne Lohss */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-16 shadow-sm border border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Portrait Image */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-sm">
                <div className="absolute -inset-3 bg-[#468966]/15 rounded-3xl rotate-1 -z-10" />
                <div className="rounded-2xl overflow-hidden shadow-md border-4 border-white bg-stone-100">
                  <img
                    src={PRACTITIONER_BIO.portraitImage}
                    alt="Corinne Lohss, Licensed Acupuncturist"
                    className="w-full h-[460px] object-cover object-top"
                  />
                </div>
                <div className="mt-4 text-center">
                  <h3 className="font-display text-2xl font-bold text-stone-900">
                    {PRACTITIONER_BIO.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#346e50]">
                    {PRACTITIONER_BIO.credentials}
                  </p>
                  <p className="text-xs text-stone-500 mt-0.5">
                    {PRACTITIONER_BIO.role}
                  </p>
                </div>
              </div>
            </div>

            {/* Bio Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase">
                <BookOpen className="w-4 h-4" />
                <span>Meet Your Practitioner</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#1e3a2c] font-bold tracking-tight">
                Empathetic, Root-Cause Care Tailored to You
              </h3>

              <div className="space-y-4 text-stone-700 text-sm sm:text-base leading-relaxed">
                {PRACTITIONER_BIO.bio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Certifications and Credentials */}
              <div className="pt-4 border-t border-stone-100 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
                  Credentials & Advanced Training
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-stone-700">
                  {PRACTITIONER_BIO.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={SITE_INFO.appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-sm font-medium px-6 py-3 rounded-full shadow transition"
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
