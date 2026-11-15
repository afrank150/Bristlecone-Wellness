import React from 'react';
import { FileText, Download, ExternalLink, BookOpen, GraduationCap } from 'lucide-react';
import { RESEARCH_STUDIES, SITE_INFO } from '../data/siteContent';

export default function Resources() {
  return (
    <section id="resources" className="py-20 sm:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <BookOpen className="w-4 h-4" />
            <span>Patient Forms & Evidence-Based Research</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Resources for Your Healing Journey
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Download your intake paperwork before your appointment, and explore peer-reviewed clinical research highlighting acupuncture’s physiological mechanisms and clinical efficacy.
          </p>
        </div>

        {/* Top: Forms & Intake Downloads */}
        <div className="mb-16">
          <h3 className="font-display text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#2a5740]" />
            <span>New Patient Paperwork</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#faf9f5] rounded-2xl p-6 border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-bold text-stone-900 text-base">New Patient Intake Form</h4>
                <p className="text-xs text-stone-600 mt-1">
                  Fill this out prior to your initial visit to save time in the clinic.
                </p>
              </div>
              <a
                href={SITE_INFO.newPatientPdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-xs font-semibold px-4 py-2.5 rounded-full transition shadow-sm shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Form (PDF)</span>
              </a>
            </div>

            <div className="bg-[#faf9f5] rounded-2xl p-6 border border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h4 className="font-display font-bold text-stone-900 text-base">Mandatory Disclosure Statement</h4>
                <p className="text-xs text-stone-600 mt-1">
                  Colorado state regulatory and clinic practice disclosure guidelines.
                </p>
              </div>
              <a
                href={SITE_INFO.mandatoryDisclosurePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-stone-300 hover:border-stone-400 text-stone-800 text-xs font-semibold px-4 py-2.5 rounded-full bg-white transition shadow-sm shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>View Statement (PDF)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom: Research Articles */}
        <div>
          <h3 className="font-display text-xl font-bold text-stone-900 mb-6 flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-[#2a5740]" />
            <span>Featured Scientific Research & Clinical Studies</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RESEARCH_STUDIES.map((study, idx) => (
              <div
                key={idx}
                className="bg-[#faf9f5] rounded-2xl p-6 border border-stone-200/80 hover:border-emerald-300 transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#346e50] bg-emerald-50 px-2 py-0.5 rounded-md">
                    {study.journal}
                  </span>
                  <h4 className="font-display text-base font-bold text-stone-900 mt-3 mb-2 leading-snug">
                    {study.title}
                  </h4>
                  <p className="text-xs font-medium text-stone-500 mb-3">
                    {study.authors}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed mb-4">
                    {study.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-stone-200/60">
                  <a
                    href={study.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2a5740] hover:text-[#1e3a2c] group"
                  >
                    <span>Read Full Study</span>
                    <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
