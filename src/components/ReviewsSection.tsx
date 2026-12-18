import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, Quote, Star } from 'lucide-react';
import { CLINIC_INFO, GOOGLE_REVIEWS, PATIENT_TAGS } from '../data/clinicData';

export const ReviewsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const total = GOOGLE_REVIEWS.length;

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section id="reviews" className="scroll-mt-20 bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#047857] ring-1 ring-[#D1FAE5]">
              Verified Google Reviews
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2933] sm:text-4xl">
              Trusted Patient Testimonials (5.0★ Rated)
            </h2>
            <p className="mt-2.5 max-w-2xl text-base text-[#475569]">
              Every one of our {CLINIC_INFO.reviewCount} Google reviews is a 5-star rating—praising
              painless treatments, clear doctor explanations, and a gentle, hygienic clinic
              experience.
            </p>
          </div>

          <a
            href={CLINIC_INFO.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 self-start whitespace-nowrap rounded-xl border border-[#D0EFF5] bg-[#F8FEFF] px-4 py-2.5 text-sm font-semibold text-[#0E7490] transition-colors hover:border-[#0891B2] hover:bg-[#ECFEFF]"
          >
            <span>Read all {CLINIC_INFO.reviewCount} reviews on Google</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div
          className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          aria-label="Most praised patient review topics"
        >
          {PATIENT_TAGS.map((tag) => (
            <span
              key={tag.label}
              className="inline-flex items-center justify-between gap-2 rounded-xl border border-[#D0EFF5] bg-[#F8FEFF] px-3.5 py-2 text-xs font-medium text-[#0F2933]"
            >
              <span>{tag.label}</span>
              <span className="shrink-0 rounded-full bg-[#ECFEFF] px-2 py-0.5 text-[11px] font-bold text-[#0E7490]">
                {tag.count}
              </span>
            </span>
          ))}
        </div>

        <div
          className="mt-8 flex flex-col justify-between rounded-3xl border border-[#D0EFF5] bg-gradient-to-br from-[#F8FEFF] to-[#ECFEFF]/70 p-6 sm:p-9"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div className="grid" aria-live="polite">
            {GOOGLE_REVIEWS.map((review, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={review.id}
                  aria-hidden={!isActive}
                  className={`col-start-1 row-start-1 transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'pointer-events-none invisible opacity-0'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0E7490] font-display text-lg font-bold text-white">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-display text-base font-bold text-[#0F2933]">
                          {review.name}
                        </p>
                        <p className="text-xs font-medium text-[#0E7490]">
                          {review.treatment} · {review.timeAgo}
                        </p>
                      </div>
                    </div>

                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="h-5 w-5 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-4">
                    <Quote
                      className="mt-1 hidden h-8 w-8 shrink-0 text-[#0891B2]/40 sm:block"
                      aria-hidden="true"
                    />
                    <blockquote className="font-display text-lg font-medium leading-relaxed text-[#0F2933] sm:text-xl">
                      “{review.quote}”
                    </blockquote>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#D0EFF5] pt-5">
            <div className="flex items-center gap-2">
              {GOOGLE_REVIEWS.map((rev, idx) => (
                <button
                  key={rev.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review ${idx + 1} by ${rev.name}`}
                  aria-current={idx === activeIndex ? 'true' : undefined}
                  className={`h-2.5 cursor-pointer rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                    idx === activeIndex ? 'w-8 bg-[#0E7490]' : 'w-2.5 bg-[#BAE6FD] hover:bg-[#38BDF8]'
                  }`}
                />
              ))}
              <span className="ml-2 whitespace-nowrap text-xs font-medium text-[#475569]">
                {activeIndex + 1} of {total}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#0E7490] transition-colors hover:bg-[#ECFEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                aria-label={isPaused ? 'Resume review rotation' : 'Pause review rotation'}
              >
                {isPaused ? (
                  <Play className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Pause className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#0E7490] transition-colors hover:bg-[#ECFEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                aria-label="Previous patient review"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#0E7490] transition-colors hover:bg-[#ECFEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                aria-label="Next patient review"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
