import React from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

function getNashikClinicStatus(): { isOpenNow: boolean; label: string } {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');

    if (weekday === 'Sun') {
      return { isOpenNow: false, label: 'Closed Sundays · Reopens Mon 10 AM' };
    }
    if (hour >= 10 && hour < 20) {
      return { isOpenNow: true, label: 'Open Today · 10:00 AM – 8:00 PM' };
    }
    if (hour < 10) {
      return { isOpenNow: false, label: 'Opens Today at 10:00 AM' };
    }
    return {
      isOpenNow: false,
      label: weekday === 'Sat' ? 'Closed · Reopens Mon 10 AM' : 'Closed · Opens Tomorrow 10 AM',
    };
  } catch {
    return { isOpenNow: true, label: 'Mon–Sat · 10:00 AM – 8:00 PM' };
  }
}

export const HeroSection: React.FC = () => {
  const status = getNashikClinicStatus();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#ECFEFF] via-[#F4FCFE] to-[#F8FEFF] pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full bg-[#22D3EE]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#10B981]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <div className="lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A5F3FC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0E7490] shadow-xs">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              <span>{CLINIC_INFO.rating} ★ ({CLINIC_INFO.reviewCount} Verified Google Reviews)</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D1FAE5] bg-[#ECFDF5] px-3 py-1.5 text-xs font-semibold text-[#047857]">
              <span
                className={`h-2 w-2 rounded-full ${
                  status.isOpenNow ? 'bg-[#059669]' : 'bg-amber-500'
                }`}
                aria-hidden="true"
              />
              <span>{status.label}</span>
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0F2933] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            Precision Implant Dentistry &amp; Gentle Oral Care in{' '}
            <span className="text-[#0E7490]">Pathardi Phata, Nashik</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334E58] sm:text-lg">
            Led by <strong className="font-semibold text-[#0F2933]">{CLINIC_INFO.doctorName}</strong>,{' '}
            {CLINIC_INFO.brandFull} brings painless root canals, precision dental implants, and
            calm family dentistry together under one hygienic, modern roof.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#book-appointment"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#047857] px-6 py-3 text-base font-semibold text-white shadow-md shadow-[#047857]/20 transition-all duration-150 hover:bg-[#065F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2"
            >
              <Calendar className="h-5 w-5" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
            <a
              href={CLINIC_INFO.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#A5F3FC] bg-white px-6 py-3 text-base font-semibold text-[#0E7490] shadow-xs transition-all duration-150 hover:border-[#0891B2] hover:bg-[#ECFEFF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>WhatsApp Clinic</span>
            </a>
          </div>

          <dl className="mt-9 grid grid-cols-1 gap-4 border-t border-[#D0EFF5] pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Care Standard
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#0F2933]">
                  Painless &amp; Clear Explanations
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Clinic Hours
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#0F2933]">
                  Mon–Sat · 10 AM – 8 PM
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
                  Location
                </dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#0F2933]">
                  Silicon Business Centre, 208
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            <div className="overflow-hidden rounded-3xl border border-[#CBEBF2] bg-white p-2.5 shadow-xl shadow-[#0E7490]/10">
              <img
                src="/images/clinic-suite.jpg"
                alt="Spotless modern dental treatment suite at Pro Dentist Dental Care and Implant Centre in Nashik"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
              <div className="rounded-2xl border border-[#D0EFF5] bg-white/95 p-3.5 shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E7490]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Specialties</span>
                </div>
                <p className="mt-1 font-display text-sm font-bold text-[#0F2933]">
                  Implants, Painless RCT &amp; Smile Care
                </p>
              </div>
              <div className="rounded-2xl border border-[#D0EFF5] bg-white/95 p-3.5 shadow-lg backdrop-blur-sm">
                <div className="flex items-center gap-1 text-amber-500" aria-hidden="true">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="ml-1 text-xs font-bold text-[#0F2933]">5.0 / 5.0</span>
                </div>
                <p className="mt-1 text-xs font-medium text-[#475569]">
                  Women-owned · Free on-site parking
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
