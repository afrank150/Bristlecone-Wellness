import React, { useState } from 'react';
import { Star, CheckCircle, ExternalLink, MessageSquare, Quote, Heart, Calendar } from 'lucide-react';
import { GOOGLE_REVIEWS_SUMMARY, FEATURED_REVIEWS, SITE_INFO } from '../data/siteContent';
import { useReviewsSummary } from '../hooks/useReviewsSummary';

// Google "G" logo SVG
function GoogleIcon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

// Helper to get clean initials (e.g., "Kristina Funck" -> "KF")
function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.slice(0, 2).toUpperCase();
}

export default function Testimonials() {
  const [selectedFilter, setSelectedFilter] = useState('All Reviews');
  const reviewsSummary = useReviewsSummary();

  const categories = ['All Reviews', 'Pain Relief & Bodywork', 'Stress & Holistic Care'];

  const filteredReviews = FEATURED_REVIEWS.filter((item) => {
    if (selectedFilter === 'All Reviews') return true;
    if (selectedFilter === 'Pain Relief & Bodywork') {
      return item.category.includes('Pain') || item.treatment.includes('Bodywork') || item.treatment.includes('Cupping');
    }
    if (selectedFilter === 'Stress & Holistic Care') {
      return item.category.includes('Stress') || item.category.includes('Holistic') || item.treatment.includes('Holistic') || item.treatment.includes('Chinese Medicine');
    }
    return true;
  });

  return (
    <section id="reviews" className="py-20 sm:py-28 bg-[#faf9f5] border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-[#468966] text-xs sm:text-sm font-bold tracking-wider uppercase mb-3">
            <Heart className="w-4 h-4 fill-current text-rose-500" />
            <span>Patient Testimonials & Reviews</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl text-[#1e3a2c] font-bold tracking-tight mb-4">
            Loved by Patients Across Denver
          </h2>
          <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
            Real stories of healing, renewed vitality, and pain relief from our community.
          </p>
        </div>

        {/* Google Reviews Trust Badge Card */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5 text-center md:text-left">
            <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-100 shadow-sm shrink-0 flex items-center justify-center">
              <GoogleIcon className="w-9 h-9" />
            </div>
            <div>
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <span className="text-2xl sm:text-3xl font-extrabold text-stone-900 font-display">
                  {reviewsSummary.rating.toFixed(1)}
                </span>
                <div className="flex items-center text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs sm:text-sm text-stone-600 font-medium">
                Flawless {reviewsSummary.rating.toFixed(1)} Rating based on <strong className="text-stone-900">{reviewsSummary.reviewCount} verified Google Reviews</strong>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <a
              href={GOOGLE_REVIEWS_SUMMARY.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#2a5740] hover:bg-[#1e3a2c] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow transition"
            >
              <span>Read on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={GOOGLE_REVIEWS_SUMMARY.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 border border-stone-300 hover:border-stone-400 text-stone-700 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full bg-stone-50 hover:bg-stone-100 transition"
            >
              <span>Write a Review</span>
            </a>
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 ${
                selectedFilter === cat
                  ? 'bg-[#2a5740] text-white shadow-sm'
                  : 'bg-white text-stone-600 hover:text-stone-900 border border-stone-200 hover:border-stone-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className={`bg-white rounded-3xl p-7 border border-stone-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between ${
                filteredReviews.length === 5 && review.id === 1 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Top: 5 Stars & Treatment Tag */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#346e50] bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    {review.treatment}
                  </span>
                </div>

                {/* Highlight Quote */}
                <div className="mb-3.5 pl-3 border-l-2 border-[#468966]">
                  <p className="text-xs font-bold text-stone-900 italic leading-snug">
                    "{review.highlight}"
                  </p>
                </div>

                {/* Full Body Text */}
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6">
                  "{review.text}"
                </p>
              </div>

              {/* Author & Verification Footer */}
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#94c4a8] to-[#468966] text-white font-bold text-xs flex items-center justify-center shadow-inner">
                    {getInitials(review.author)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-stone-900 text-sm">
                      {review.author}
                    </h4>
                    <p className="text-[11px] text-stone-500">
                      Verified Patient • {review.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-medium">
                  <GoogleIcon className="w-3 h-3" />
                  <span>Google</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Callout */}
        <div className="mt-16 text-center bg-gradient-to-r from-[#1e3a2c] to-[#2a5740] rounded-3xl p-8 sm:p-10 text-white shadow-md">
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
            Ready to Experience the Difference?
          </h3>
          <p className="text-stone-200 text-sm sm:text-base max-w-xl mx-auto mb-6">
            Join the dozens of patients who have found lasting relief, deeper relaxation, and balanced health at Bristlecone Wellness.
          </p>
          <a
            href={SITE_INFO.appointmentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#468966] hover:bg-[#346e50] text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-lg transition transform hover:-translate-y-0.5"
          >
            <Calendar className="w-4 h-4 text-emerald-100" />
            <span>Schedule Your Initial Visit</span>
          </a>
        </div>

      </div>
    </section>
  );
}
