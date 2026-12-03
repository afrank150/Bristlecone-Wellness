import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Calendar, Send, CheckCircle, ExternalLink } from 'lucide-react';
import { SITE_INFO } from '../data/siteContent';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Create mailto fallback so user request goes directly to Corinne
    const subject = encodeURIComponent(`Website Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${SITE_INFO.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <MapPin className="w-4 h-4" />
            <span>Location & Appointments</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Schedule a Visit or Get in Touch
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Bristlecone Wellness welcomes patients by appointment in Northwest Denver, convenient to Edgewater, Sloan's Lake, the Highlands, and Wheat Ridge.
          </p>
        </div>

        {/* Contact Content Grid: Clinic Details & Inquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-stretch mb-8 sm:mb-10">
          
          {/* Left Column: Clinic Details */}
          <div className="bg-[#faf9f5] rounded-[2.5rem] p-8 sm:p-10 border border-stone-200/90 shadow-sm flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-900 mb-6">
                Clinic Information
              </h3>

              <div className="space-y-4 text-sm sm:text-base">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">Bristlecone Wellness LLC</p>
                    <p className="text-stone-700">{SITE_INFO.address}</p>
                    <p className="text-stone-700">{SITE_INFO.cityStateZip}</p>
                    <p className="text-xs text-stone-500 mt-1">{SITE_INFO.locationDetails}</p>
                    <a
                      href={SITE_INFO.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#2a5740] hover:underline mt-2"
                    >
                      <span>Open in Google Maps</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">Phone</p>
                    <a
                      href={`tel:${SITE_INFO.phone}`}
                      className="text-stone-700 hover:text-[#2a5740] transition"
                    >
                      {SITE_INFO.phoneFormatted} (Call or Text)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">Email</p>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="text-stone-700 hover:text-[#2a5740] transition"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-[#2a5740] shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-stone-900">Clinic Hours</p>
                    <p className="text-stone-700">By Appointment Only</p>
                    <p className="text-xs text-stone-500 mt-0.5">Monday – Friday, Select Weekend Hours</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-200">
              <a
                href={SITE_INFO.appointmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white font-medium py-3.5 px-6 rounded-2xl shadow transition"
              >
                <Calendar className="w-4 h-4 text-emerald-200" />
                <span>Book Appointment in Acuity</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact Inquiry Form */}
          <div className="bg-[#faf9f5] rounded-[2.5rem] p-8 sm:p-10 border border-stone-200/90 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="font-display text-2xl font-bold text-stone-900 mb-2">
                Send Us a Message
              </h3>
              <p className="text-stone-600 text-sm mb-6 leading-relaxed">
                Have questions about treatments, availability, or your condition? Fill out the quick form below to get in touch with Corinne directly.
              </p>

              {submitted ? (
                <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                  <CheckCircle className="w-10 h-10 text-[#2a5740] mx-auto" />
                  <h4 className="font-display font-bold text-stone-900 text-lg">Thank You!</h4>
                  <p className="text-sm text-stone-600">
                    Your inquiry email is opened. We will get back to you within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#468966] bg-white text-stone-900 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#468966] bg-white text-stone-900 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        placeholder="(720) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#468966] bg-white text-stone-900 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      How Can We Help You? *
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Tell us a little bit about what you are seeking care for or any questions you have..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-[#468966] bg-white text-stone-900 text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white font-medium py-3.5 px-6 rounded-full shadow transition duration-200"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Full-Width Embedded Google Map */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-stone-200/90 shadow-sm h-80 sm:h-96 lg:h-[420px] w-full bg-stone-100 group">
          <iframe
            title="Bristlecone Wellness Clinic Location"
            src={SITE_INFO.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href={SITE_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 right-4 bg-white/95 hover:bg-white text-[#1e3a2c] text-xs font-semibold px-4 py-2.5 rounded-full shadow-md border border-stone-200/80 flex items-center gap-1.5 transition-all duration-200 hover:shadow-lg"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#2a5740]" />
          </a>
        </div>

      </div>
    </section>
  );
}
