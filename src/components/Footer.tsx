import React from 'react';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { ClinicLogo } from './ClinicLogo';
import { CLINIC_INFO } from '../data/clinicData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0F2933] text-[#E2F3F7]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <ClinicLogo inverted />
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B9DCE4]">
            {CLINIC_INFO.description}
          </p>
          <p className="mt-3 text-xs font-medium text-[#8ECAD8]">
            Lead Clinician: {CLINIC_INFO.doctorName}
          </p>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-3 space-y-2.5 text-sm text-[#B9DCE4]">
            <li>
              <a href="#treatments" className="hover:text-white">
                Clinical Services
              </a>
            </li>
            <li>
              <a href="#doctor" className="hover:text-white">
                About Practice
              </a>
            </li>
            <li>
              <a href="#reviews" className="hover:text-white">
                Patient Testimonials
              </a>
            </li>
            <li>
              <a href="#book-appointment" className="hover:text-white">
                Schedule Consultation
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
            Clinic Address &amp; Contact
          </h3>
          <ul className="mt-3 space-y-3 text-sm text-[#B9DCE4]">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
              <span>
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2},{' '}
                {CLINIC_INFO.addressLine3}
              </span>
            </li>
            <li>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#22D3EE]"
              >
                <Phone className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a
                href={CLINIC_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold text-[#6EE7B7] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-[#9CC7D2] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p>
            © {new Date().getFullYear()} {CLINIC_INFO.brandFull}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-end">
            <span>Mon–Sat: 10:00 AM – 8:00 PM · Sunday: Closed</span>
            <span aria-hidden="true" className="hidden text-white/25 sm:inline">
              |
            </span>
            <a
              href="https://techartmedia.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded px-1 py-0.5 font-medium text-[#E2F3F7] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              Powered by{' '}
              <span className="font-bold tracking-wide text-[#22D3EE] underline decoration-[#22D3EE]/50 underline-offset-4 hover:decoration-[#22D3EE]">
                TechArtMedia
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
