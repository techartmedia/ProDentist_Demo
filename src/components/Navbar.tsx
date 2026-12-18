import React, { useState } from 'react';
import { Calendar, Menu, Phone, X } from 'lucide-react';
import { ClinicLogo } from './ClinicLogo';
import { CLINIC_INFO } from '../data/clinicData';

const NAV_LINKS = [
  { label: 'Services', href: '#treatments' },
  { label: 'About Practice', href: '#doctor' },
  { label: 'Testimonials', href: '#reviews' },
  { label: 'Contact & Hours', href: '#visit' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#D0EFF5] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 xl:px-8">
        <ClinicLogo />

        <nav className="hidden items-center gap-3 lg:flex xl:gap-7" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap rounded-md px-1.5 py-1 text-sm font-medium text-[#334E58] transition-colors duration-150 hover:text-[#0E7490] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex xl:gap-3">
          <a
            href={CLINIC_INFO.phoneHref}
            aria-label={`Call clinic at ${CLINIC_INFO.phoneDisplay}`}
            title={`Call ${CLINIC_INFO.phoneDisplay}`}
            className="inline-flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#BAE6FD] bg-[#F0FDFF] px-3 text-sm font-semibold text-[#0E7490] transition-colors duration-150 hover:bg-[#E0F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2 xl:px-3.5"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#book-appointment"
            className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-xl bg-[#047857] px-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#065F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2 xl:px-4"
          >
            <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Book Appointment</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D0EFF5] bg-white text-[#0F2933] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[#D0EFF5] bg-white px-4 pb-5 pt-3 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-[#0F2933] hover:bg-[#ECFEFF] hover:text-[#0E7490]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={CLINIC_INFO.phoneHref}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#BAE6FD] bg-[#F0FDFF] px-4 py-2.5 text-sm font-semibold text-[#0E7490]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {CLINIC_INFO.phoneDisplay}</span>
            </a>
            <a
              href="#book-appointment"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Book Appointment</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
