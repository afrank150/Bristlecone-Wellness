import React from 'react';
import { ArrowUp, MapPin, Phone, Mail } from 'lucide-react';
import { SITE_INFO, NAVIGATION_LINKS } from '../data/siteContent';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-stone-800">
          
          {/* Brand & Mission (Col 1-5) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logo.svg"
                alt="Bristlecone Wellness Pine Logo"
                className="w-9 h-9 object-contain brightness-125"
              />
              <span className="font-display text-xl sm:text-2xl font-bold tracking-wider text-white">
                Bristlecone Wellness
              </span>
            </div>

            <p className="text-stone-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Empowering your body's innate capacity for resilience, balance, and sustained vitality through Traditional Chinese Medicine and holistic therapies in Denver, CO.
            </p>

            <div className="pt-2 flex items-center gap-4">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#2a5740] flex items-center justify-center text-stone-300 hover:text-white transition"
                aria-label="Instagram profile"
              >
                <img src="/assets/instagram.svg" alt="Instagram" className="w-4 h-4 filter invert opacity-80 hover:opacity-100" />
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-stone-800 hover:bg-[#2a5740] flex items-center justify-center text-stone-300 hover:text-white transition"
                aria-label="Facebook page"
              >
                <img src="/assets/facebook.svg" alt="Facebook" className="w-4 h-4 filter invert opacity-80 hover:opacity-100" />
              </a>
            </div>
          </div>

          {/* Quick Links (Col 6-8) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {NAVIGATION_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-stone-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours (Col 9-12) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              Clinic Contact
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-stone-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href={SITE_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition"
                >
                  {SITE_INFO.address}, {SITE_INFO.cityStateZip}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${SITE_INFO.phone}`} className="hover:text-white transition">
                  {SITE_INFO.phoneFormatted}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:text-white transition">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="pt-2 text-stone-500 text-xs">
                Treatments available by appointment only.
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Disclaimers & Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} Bristlecone Wellness LLC. All rights reserved. 
            Licensed Acupuncturist, State of Colorado.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-stone-400 hover:text-white transition group"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
