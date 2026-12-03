import { useState, useEffect } from 'react';
import { GOOGLE_REVIEWS_SUMMARY } from '../data/siteContent';

let cachedSummary = null;
let fetchPromise = null;

function fetchReviewsSummary() {
  if (cachedSummary) return Promise.resolve(cachedSummary);
  if (!fetchPromise) {
    fetchPromise = fetch('/reviews-summary.json')
      .then((res) => {
        if (!res.ok) throw new Error('Reviews summary file not found');
        return res.json();
      })
      .then((data) => {
        if (data && typeof data.reviewCount === 'number') {
          cachedSummary = {
            rating: typeof data.rating === 'number' ? data.rating : GOOGLE_REVIEWS_SUMMARY.rating,
            reviewCount: data.reviewCount,
          };
          return cachedSummary;
        }
        return null;
      })
      .catch(() => null)
      .finally(() => {
        fetchPromise = null;
      });
  }
  return fetchPromise;
}

export function useReviewsSummary() {
  const [summary, setSummary] = useState(() => ({
    ...GOOGLE_REVIEWS_SUMMARY,
    ...(cachedSummary || {}),
  }));

  useEffect(() => {
    let isMounted = true;
    fetchReviewsSummary().then((data) => {
      if (isMounted && data) {
        setSummary((prev) => ({
          ...prev,
          ...data,
        }));
      }
    });

    return () => {
      isMounted = false;
    };
  }, []);

  return summary;
}
