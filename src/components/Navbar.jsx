import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Phone, Calendar, Clock, MapPin } from 'lucide-react';
import { SITE_INFO, NAVIGATION_LINKS } from '../data/siteContent';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const textRef = useRef(null);
  const [logoHeight, setLogoHeight] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!textRef.current) return;

    const updateSize = () => {
      if (textRef.current) {
        const height = textRef.current.getBoundingClientRect().height;
        if (height > 0) {
          setLogoHeight(height);
        }
      }
    };

    updateSize();

    if (document.fonts) {
      document.fonts.ready.then(updateSize);
    }

    const observer = new ResizeObserver(updateSize);
    observer.observe(textRef.current);
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top micro-bar for quick contact */}
      <div className="bg-[#1e3a2c] text-stone-200 text-xs py-2 px-4 sm:px-8 border-b border-pine-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4 text-stone-300">
            <a
              href={SITE_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={`View clinic location at ${SITE_INFO.address}, ${SITE_INFO.cityStateZip} on Google Maps`}
              className="flex items-center gap-1.5 hover:text-white transition underline-offset-2 hover:underline cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-pine-300" />
              <span>Northwest Denver, CO (Near Sloan's Lake)</span>
            </a>
            <span className="hidden md:inline text-stone-500">•</span>
            <a href={`tel:${SITE_INFO.phone}`} className="flex items-center gap-1.5 hover:text-white transition">
              <Phone className="w-3.5 h-3.5 text-pine-300" />
              <span>{SITE_INFO.phoneFormatted}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 text-stone-300">
            <span className="hidden sm:inline">By Appointment Only</span>
            <a
              href={SITE_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#d5be9f] hover:text-white font-medium transition underline underline-offset-2"
            >
              Online Booking Available
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-stone-200 py-3'
            : 'bg-[#faf9f5]/95 backdrop-blur-sm py-4 border-b border-stone-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo and Brand Title */}
          <a href="#" className="flex items-center gap-2.5 group">
            <img
              src="/assets/logo.svg"
              alt="Bristlecone Wellness Logo"
              style={{
                height: logoHeight ? `${logoHeight}px` : '1.2em',
                width: 'auto',
              }}
              className="object-contain shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span
              ref={textRef}
              className="font-display text-xl sm:text-2xl font-bold tracking-wider text-[#1e3a2c] leading-tight select-none"
            >
              Bristlecone Wellness
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {NAVIGATION_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-700 hover:text-[#2a5740] text-sm font-medium transition-colors tracking-wide relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#468966] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={SITE_INFO.appointmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-sm font-medium px-5 py-2.5 rounded-full shadow-sm hover:shadow transition-all duration-200 active:scale-95"
            >
              <Calendar className="w-4 h-4 text-emerald-200" />
              <span>Book Appointment</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top duration-200">
            <div className="flex flex-col space-y-3">
              {NAVIGATION_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-stone-800 hover:text-[#2a5740] hover:bg-stone-50 px-3 py-2.5 rounded-md text-base font-medium transition"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
                <a
                  href={SITE_INFO.appointmentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white py-3 rounded-lg font-medium text-center shadow"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment Online</span>
                </a>
                <a
                  href={`tel:${SITE_INFO.phone}`}
                  onClick={closeMenu}
                  className="w-full flex items-center justify-center gap-2 border border-stone-300 text-stone-700 py-2.5 rounded-lg font-medium text-center"
                >
                  <Phone className="w-4 h-4 text-[#2a5740]" />
                  <span>Call: {SITE_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
