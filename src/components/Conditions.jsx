import React from 'react';
import { Activity, Utensils, Moon, Heart, Shield, CheckCircle2, MessageSquare, Phone } from 'lucide-react';
import { CONDITIONS_TREATED, SITE_INFO } from '../data/siteContent';

const ICON_MAP = {
  Activity: Activity,
  Utensils: Utensils,
  Moon: Moon,
  Heart: Heart,
  Shield: Shield,
};

export default function Conditions() {
  return (
    <section id="conditions" className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <Activity className="w-4 h-4" />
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
            const IconComponent = ICON_MAP[item.icon] || Activity;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-7 sm:p-8 shadow-sm border border-stone-200 hover:border-emerald-300 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#2a5740] flex items-center justify-center mb-5">
                    <IconComponent className="w-6 h-6" />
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
                    <span>Schedule care for {item.category.split(' ')[0]}</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </div>
              </div>
            );
          })}

          {/* Custom Question Card */}
          <div className="bg-gradient-to-br from-[#1e3a2c] to-[#2a5740] rounded-3xl p-7 sm:p-8 shadow-md text-white flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-emerald-300 flex items-center justify-center mb-5">
                <MessageSquare className="w-6 h-6" />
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
