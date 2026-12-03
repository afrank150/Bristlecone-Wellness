import React from 'react';
import { CheckCircle2, MessageSquare, Phone, HandHeart } from 'lucide-react';
import { CONDITIONS_TREATED, SITE_INFO } from '../data/siteContent';

const BOTANICAL_ILLUSTRATIONS = {
  // Pain Management & Sports Injuries: Flowing Meridian & Botanical Sprig with Acupoints
  Activity: () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
      {/* Flowing meridian S-curve */}
      <path
        d="M24 8C20 14.5 28 21.5 24 28.5C21 33.5 24.5 37.5 24 41"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Paired botanical leaves along the channel */}
      <path
        d="M22.8 16.5C17.5 15.8 13.5 12.2 15 8.8C18.8 9.5 21.8 12.6 22.8 16.5Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M25.3 23.5C30.6 22.8 34.5 19.2 33 15.8C29.2 16.5 26.3 19.6 25.3 23.5Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M22.8 31.5C17.8 30.8 14.2 27.5 15.6 24.2C19.2 24.9 21.8 27.8 22.8 31.5Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Warm gold acupoint nodes */}
      <circle cx="24" cy="8" r="1.6" fill="#b8844d" />
      <circle cx="24.9" cy="20.5" r="1.5" fill="#b8844d" />
      <circle cx="23.2" cy="34.5" r="1.5" fill="#b8844d" />
    </svg>
  ),

  // Digestive Health & Nutrition: Apothecary Herbal Infusion Bowl & Botanical Leaves
  Utensils: () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
      {/* Rising warm Qi / herbal steam in antique gold */}
      <path
        d="M20.5 18.5C19 16 22 13.5 20.5 10.5"
        stroke="#b8844d"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M25.5 16.5C24 14 27 11.5 25.5 8.5"
        stroke="#b8844d"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Fresh botanical herbs resting in the bowl */}
      <path
        d="M26.5 26C27.8 20.2 32.5 17.2 35.8 18.2C34.8 22.2 30.8 25 26.5 26Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M22.5 26C20.8 21.5 16.5 19.5 13.8 20.5C14.8 23.8 18.5 25.5 22.5 26Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Ceramic apothecary bowl */}
      <path
        d="M10.5 26H37.5"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M12 26C12 33.5 17.2 38 24 38C30.8 38 36 33.5 36 26"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M19.5 38.2H28.5"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  ),

  // Stress, Sleep & Nervous System: Slender Crescent Moon & Star
  Moon: () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
      {/* Slender fine-line crescent */}
      <path
        d="M28.5 10.5A13 13 0 1 0 36.8 30.2A10.4 10.4 0 1 1 28.5 10.5Z"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Four-point star in warm gold */}
      <path
        d="M31 15L31.9 17.6L34.5 18.5L31.9 19.4L31 22L30.1 19.4L27.5 18.5L30.1 17.6L31 15Z"
        stroke="#b8844d"
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <circle cx="36" cy="13" r="1.2" fill="#b8844d" />
    </svg>
  ),

  // Women's Health & Fertility: Sacred Blooming Lotus
  Heart: () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
      {/* Subtle golden crown dot */}
      <circle cx="24" cy="9" r="1.5" fill="#b8844d" />
      {/* Center lotus petal */}
      <path
        d="M24 12.5C20.2 18.8 19.8 26.2 24 33C28.2 26.2 27.8 18.8 24 12.5Z"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Inner side petals */}
      <path
        d="M24 33C18.2 29.2 14.5 22.5 16.2 16C19.8 17.8 21.4 23.2 24 33Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M24 33C29.8 29.2 33.5 22.5 31.8 16C28.2 17.8 26.6 23.2 24 33Z"
        stroke="#2a5740"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Outer cradling petals */}
      <path
        d="M23.2 33.2C16.5 32.5 10.8 28.2 10 22.2C14.5 22.8 18.5 26.5 23.2 33.2Z"
        stroke="#2a5740"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M24.8 33.2C31.5 32.5 37.2 28.2 38 22.2C33.5 22.8 29.5 26.5 24.8 33.2Z"
        stroke="#2a5740"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Serene water horizon line */}
      <path
        d="M16.5 37.2Q24 39.2 31.5 37.2"
        stroke="#b8844d"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  ),

  // Immunity & Internal Medicine: Ginkgo Biloba Longevity Leaf
  Shield: () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-9 h-9" aria-hidden="true">
      {/* Protective golden Qi arc */}
      <path
        d="M16.5 10.5A13.5 13.5 0 0 1 31.5 10.5"
        stroke="#b8844d"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      {/* Two-lobed Ginkgo fan blade */}
      <path
        d="M24 28.5C16.8 26.2 11 20 12.8 14C14.6 10.8 19.8 11.2 23 15.8C23.5 16.6 24 17.6 24 17.6C24 17.6 24.5 16.6 25 15.8C28.2 11.2 33.4 10.8 35.2 14C37 20 31.2 26.2 24 28.5Z"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Delicate internal leaf veins */}
      <path
        d="M24 26.5L18.2 16.8M24 26.5L21.2 15.2M24 26.5L26.8 15.2M24 26.5L29.8 16.8"
        stroke="#2a5740"
        strokeWidth="1.05"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Graceful stem */}
      <path
        d="M24 28.5C23.8 33 22.2 36.8 20.5 40"
        stroke="#1e3a2c"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  ),

  // Custom Consultation: Clean Minimalist Conversation Dialogue
  Consultation: () => (
    <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8" aria-hidden="true">
      {/* Speech bubble outline in soft emerald */}
      <path
        d="M13 15C13 11.5 16 9 20.5 9H27.5C32 9 35 11.5 35 15V24C35 27.5 32 30 27.5 30H21.5L15.5 35V30C13.8 29.5 13 27.5 13 24V15Z"
        stroke="#a7f3d0"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

const getScheduleLabel = (category) => {
  if (category.includes('Pain')) return 'Schedule care for Pain Relief';
  if (category.includes('Digestive')) return 'Schedule care for Digestive Health';
  if (category.includes('Stress')) return 'Schedule care for Stress & Sleep';
  if (category.includes("Women's")) return "Schedule care for Women's Health";
  if (category.includes('Immunity')) return 'Schedule care for Immunity & Vitality';
  return 'Schedule an appointment';
};

export default function Conditions() {
  return (
    <section id="conditions" className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <HandHeart className="w-4 h-4" />
            <span>Conditions & Symptoms We Treat</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Whole-Body Health From Root to Branch
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Almost any health complaint can be improved with Traditional Chinese Medicine. 
            Because we evaluate your unique constitutional pattern, we target the foundational imbalances behind your symptoms.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CONDITIONS_TREATED.map((item, idx) => {
            const IllustrationComponent = BOTANICAL_ILLUSTRATIONS[item.icon] || BOTANICAL_ILLUSTRATIONS.Activity;
            return (
              <div
                key={idx}
                className="group bg-white rounded-[2.5rem] p-8 shadow-sm border border-stone-200/90 hover:border-[#346e50]/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Fine-Line Botanical Medallion */}
                  <div className="relative w-16 h-16 rounded-full bg-[#f6f5ef] border border-[#2a5740]/15 flex items-center justify-center mb-6 group-hover:bg-[#eef3ef] transition-colors duration-300">
                    <div className="absolute inset-1 rounded-full border border-dashed border-[#2a5740]/20 pointer-events-none" />
                    <IllustrationComponent />
                  </div>
                  
                  <h3 className="font-display text-xl font-bold text-stone-900 mb-3">
                    {item.category}
                  </h3>
                  
                  <p className="text-stone-600 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-stone-100">
                    {item.conditions.map((cond, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-stone-700">
                        <CheckCircle2 className="w-4 h-4 text-[#468966] shrink-0 mt-0.5" />
                        <span>{cond}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-stone-100">
                  <a
                    href={SITE_INFO.appointmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-[#2a5740] hover:text-[#1e3a2c] inline-flex items-center gap-1 group"
                  >
                    <span>{getScheduleLabel(item.category)}</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            );
          })}

          {/* Custom Question Card */}
          <div className="bg-gradient-to-br from-[#1e3a2c] to-[#2a5740] rounded-[2.5rem] p-8 shadow-md text-white flex flex-col justify-between">
            <div>
              {/* Fine-Line Botanical Medallion matching grid alignment */}
              <div className="relative w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-6">
                <div className="absolute inset-1 rounded-full border border-dashed border-white/25 pointer-events-none" />
                <BOTANICAL_ILLUSTRATIONS.Consultation />
              </div>
              <h3 className="font-display text-xl font-bold text-white mb-3">
                Have a Specific Condition in Mind?
              </h3>
              <p className="text-emerald-100 text-sm leading-relaxed mb-6">
                Not sure if acupuncture or Chinese herbal therapies are the right fit for your situation? Corinne is always happy to connect and answer your questions before booking.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/20">
              <a
                href={`tel:${SITE_INFO.phone}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#1e3a2c] font-semibold text-sm py-3 px-4 rounded-xl hover:bg-stone-100 transition shadow"
              >
                <Phone className="w-4 h-4 text-[#2a5740]" />
                <span>Call {SITE_INFO.phoneFormatted}</span>
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="w-full inline-flex items-center justify-center text-xs text-stone-200 hover:text-white py-1 transition"
              >
                Or email {SITE_INFO.email}
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
