import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  ShieldPlus,
  Smile,
  Sparkles,
  Stethoscope,
  Wrench,
} from 'lucide-react';
import { TREATMENTS, TreatmentItem } from '../data/clinicData';

const ICON_MAP: Record<TreatmentItem['iconName'], React.ReactNode> = {
  implant: <Wrench className="h-5 w-5" aria-hidden="true" />,
  rct: <ShieldPlus className="h-5 w-5" aria-hidden="true" />,
  whitening: <Sparkles className="h-5 w-5" aria-hidden="true" />,
  cleaning: <Stethoscope className="h-5 w-5" aria-hidden="true" />,
  ortho: <Smile className="h-5 w-5" aria-hidden="true" />,
  family: <HeartHandshake className="h-5 w-5" aria-hidden="true" />,
};

interface TreatmentsSectionProps {
  onSelectTreatmentForBooking: (treatmentTitle: string) => void;
}

export const TreatmentsSection: React.FC<TreatmentsSectionProps> = ({
  onSelectTreatmentForBooking,
}) => {
  const [selectedId, setSelectedId] = useState<string>(TREATMENTS[0].id);
  const focusPanelRef = useRef<HTMLDivElement>(null);

  const activeTreatment =
    TREATMENTS.find((item) => item.id === selectedId) ?? TREATMENTS[0];

  const handleSelectTreatment = (id: string) => {
    setSelectedId(id);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      focusPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  return (
    <section id="treatments" className="scroll-mt-20 bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0E7490] ring-1 ring-[#A5F3FC]">
              Clinical Specialties
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2933] sm:text-4xl">
              Specialized Dental &amp; Implant Treatments
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-[#475569]">
              From single-tooth implants and gentle root canals to teeth whitening, every treatment
              begins with clear, transparent clinical explanations.
            </p>
          </div>
          <a
            href="#book-appointment"
            className="inline-flex items-center gap-2 self-start whitespace-nowrap text-sm font-semibold text-[#0E7490] transition-colors hover:text-[#0891B2] lg:self-auto"
          >
            <span>Schedule a clinical consultation</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid items-stretch gap-8 lg:grid-cols-12">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {TREATMENTS.map((item) => {
              const isSelected = item.id === activeTreatment.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTreatment(item.id)}
                  className={`group flex h-full cursor-pointer flex-col rounded-2xl border p-5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                    isSelected
                      ? 'border-[#0891B2] bg-[#F0FDFF] shadow-md shadow-[#0891B2]/10'
                      : 'border-[#E2EFF3] bg-white hover:border-[#A5F3FC] hover:bg-[#F8FEFF]'
                  }`}
                >
                  <div className="flex w-full items-start justify-between gap-3">
                    <div
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-[#0E7490] text-white'
                          : 'bg-[#ECFEFF] text-[#0E7490] group-hover:bg-[#CFFAFE]'
                      }`}
                    >
                      {ICON_MAP[item.iconName]}
                    </div>
                    <span className="rounded-full bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-medium text-[#475569]">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F2933]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold uppercase tracking-wide text-[#0E7490]">
                    {item.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div ref={focusPanelRef} className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#D0EFF5] bg-[#F8FEFF] shadow-sm">
              <div className="overflow-hidden border-b border-[#D0EFF5]">
                <img
                  src="/images/implants-whitening.jpg"
                  alt="Porcelain dental implant crown and VITA tooth shade guide at Pro Dentist"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
                    Selected Treatment Focus
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0F2933]">
                    {activeTreatment.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334E58]">
                    {activeTreatment.description}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#D0EFF5] pt-5">
                    {activeTreatment.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#0F2933]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <a
                    href="#book-appointment"
                    onClick={() => onSelectTreatmentForBooking(activeTreatment.title)}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#0E7490] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#155E75] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] focus-visible:ring-offset-2"
                  >
                    <span>Book This Consultation</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
