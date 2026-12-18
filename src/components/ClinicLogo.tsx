import React from 'react';
import { CLINIC_INFO } from '../data/clinicData';

interface ClinicLogoProps {
  inverted?: boolean;
  showSubtitle?: boolean;
}

export const ClinicLogo: React.FC<ClinicLogoProps> = ({
  inverted = false,
  showSubtitle = true,
}) => {
  return (
    <a
      href="#top"
      className="inline-flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2 rounded-xl"
      aria-label={`${CLINIC_INFO.brandFull} home`}
    >
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover:scale-105 ${
          inverted
            ? 'bg-white/10 ring-1 ring-white/25'
            : 'bg-[#ECFEFF] ring-1 ring-[#A5F3FC]'
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <path
            d="M22 12C15.8 12 12 16.8 12 23.5C12 31 15.8 36.8 17.8 46C18.6 50 20.8 53.5 24 53.5C27 53.5 28.5 49 30.2 43C30.8 41 31.3 40.2 32 40.2C32.7 40.2 33.2 41 33.8 43C35.5 49 37 53.5 40 53.5C43.2 53.5 45.4 50 46.2 46C48.2 36.8 52 31 52 23.5C52 16.8 48.2 12 42 12C38.4 12 35.6 13.8 32 13.8C28.4 13.8 25.6 12 22 12Z"
            fill={inverted ? '#ECFEFF' : '#0E7490'}
          />
          <path
            d="M27.5 24.5H36.5M28.5 29.5H35.5M29.5 34.5H34.5"
            stroke={inverted ? '#0E7490' : '#ECFEFF'}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <rect
            x="29.5"
            y="17.5"
            width="5"
            height="4"
            rx="1.2"
            fill="#10B981"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-tight whitespace-nowrap">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            inverted ? 'text-white' : 'text-[#0F2933]'
          }`}
        >
          Pro Dentist
        </span>
        {showSubtitle && (
          <span
            className={`text-[10px] sm:text-[11px] font-semibold tracking-wide uppercase ${
              inverted ? 'text-[#A5F3FC]' : 'text-[#0E7490]'
            }`}
          >
            Dental Care &amp; Implant Centre
          </span>
        )}
      </div>
    </a>
  );
};
