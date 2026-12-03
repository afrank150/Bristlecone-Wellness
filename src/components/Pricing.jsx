import React from 'react';
import { Check, Calendar, CreditCard, FileText, Leaf, Sparkles } from 'lucide-react';
import { PRICING_PLANS, SITE_INFO } from '../data/siteContent';

export default function Pricing() {
  return (
    <section id="pricing" className="py-20 sm:py-28 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <CreditCard className="w-4 h-4" />
            <span>Transparent Pricing & Fee Schedule</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Invest in Your Long-Term Health
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Every session is a one-on-one personalized clinical experience dedicated entirely to your recovery.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={index}
              className={`rounded-[2.5rem] p-8 flex flex-col justify-between transition-all duration-300 ${
                plan.popular
                  ? 'bg-[#1e3a2c] text-white border border-[#2a5740] shadow-md'
                  : 'bg-[#faf9f5] text-stone-800 border border-stone-200/90 hover:border-[#2a5740]/40 shadow-sm'
              }`}
            >
              <div>
                {plan.popular && (
                  <div className="mb-3">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-emerald-100 bg-[#2a5740] px-3.5 py-1 rounded-full border border-white/10">
                      New Patient Visit
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-start mb-2">
                  <h3 className={`font-display text-lg font-bold ${plan.popular ? 'text-white' : 'text-stone-900'}`}>
                    {plan.name}
                  </h3>
                </div>

                <div className={`flex items-baseline gap-2 ${plan.priceNote ? 'mb-1' : 'mb-4'}`}>
                  <span className={`text-2xl sm:text-3xl font-semibold ${plan.popular ? 'text-white' : 'text-[#2a5740]'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-xs sm:text-sm ${plan.popular ? 'text-stone-300' : 'text-stone-500'}`}>
                    / {plan.duration}
                  </span>
                </div>
                {plan.priceNote && (
                  <div className={`text-xs font-medium mb-3 ${plan.popular ? 'text-stone-300' : 'text-stone-500'}`}>
                    {plan.priceNote}
                  </div>
                )}

                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${plan.popular ? 'text-stone-200' : 'text-stone-600'}`}>
                  {plan.description}
                </p>

                <div className={`space-y-2.5 pt-4 border-t ${plan.popular ? 'border-white/15' : 'border-stone-200'}`}>
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${plan.popular ? 'text-[#88b69b]' : 'text-[#468966]'}`} />
                      <span className={plan.popular ? 'text-stone-200' : 'text-stone-700'}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4">
                {plan.callToSchedule ? (
                  <div className="rounded-2xl bg-white/95 border border-stone-200/90 py-3 px-4 text-center shadow-xs">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#346e50] mb-1">
                      Call or Text to Schedule
                    </p>
                    <p className="font-display text-sm sm:text-base font-semibold text-stone-800 tracking-normal">
                      {SITE_INFO.phoneFormatted}
                    </p>
                  </div>
                ) : (
                  <a
                    href={plan.bookingLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-semibold transition-all shadow ${
                      plan.popular
                        ? 'bg-[#faf9f5] hover:bg-[#f3f0e8] text-[#1e3a2c]'
                        : 'bg-[#2a5740] hover:bg-[#1e3a2c] text-white'
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Now</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Insurance & Payment Notice Box */}
        <div className="mt-16 bg-[#faf9f5] rounded-3xl p-6 sm:p-8 border border-stone-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-stone-700">
          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-sm">Insurance & Superbills</h4>
              <p className="text-xs text-stone-600 mt-1">
                We provide itemized Superbills with ICD-10 and CPT codes for out-of-network insurance reimbursement.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
              <CreditCard className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-sm">HSA & FSA Accepted</h4>
              <p className="text-xs text-stone-600 mt-1">
                You may use your Health Savings Account (HSA) or Flexible Spending Account (FSA) cards for all qualifying treatments.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-sm">10% Package Discount</h4>
              <p className="text-xs text-stone-600 mt-1">
                Ask about our treatment package deals for a 10% discount on ongoing wellness and recovery care.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
              <Leaf className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-bold text-stone-900 text-sm">Herbal Pharmacy</h4>
              <p className="text-xs text-stone-600 mt-1">
                Custom herbal formulas and topical liniments are prescribed separately according to clinical need.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
