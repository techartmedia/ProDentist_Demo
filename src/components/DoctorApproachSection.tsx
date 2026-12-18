import React from 'react';
import { Award, Car, Check, CreditCard, ShieldCheck, Sparkles } from 'lucide-react';
import { CLINIC_HIGHLIGHTS, CLINIC_INFO } from '../data/clinicData';

const HIGHLIGHT_ICONS = [Award, Car, CreditCard, Sparkles];

export const DoctorApproachSection: React.FC = () => {
  return (
    <section
      id="doctor"
      className="scroll-mt-20 border-y border-[#D0EFF5] bg-gradient-to-b from-[#F4FCFE] to-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-[#CBEBF2] bg-white p-2.5 shadow-lg shadow-[#0E7490]/10">
            <img
              src="/images/dr-pooja-consultation.jpg"
              alt="Dr. Pooja Jagtap Chavan explaining a gentle dental treatment plan to a patient"
              className="aspect-[4/3] w-full rounded-2xl object-cover"
            />
            <div className="mt-3 flex items-center justify-between rounded-2xl bg-[#ECFEFF] px-4 py-3">
              <div>
                <p className="font-display text-base font-bold text-[#0F2933]">
                  {CLINIC_INFO.doctorName}
                </p>
                <p className="text-xs font-medium text-[#0E7490]">
                  {CLINIC_INFO.doctorRole}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-[#D1FAE5]">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Women-Owned</span>
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <span className="inline-flex items-center rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0E7490] ring-1 ring-[#A5F3FC]">
            Lead Clinician &amp; Practice
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2933] sm:text-4xl">
            Clinical Precision &amp; Patient-First Oral Care
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#334E58]">
            Patients across Indiranagar and Pathardi Phata consistently highlight{' '}
            <strong className="font-semibold text-[#0F2933]">Dr. Pooja Jagtap Chavan’s</strong>{' '}
            calm, reassuring chairside manner. Before every procedure—whether a routine filling,
            teeth whitening, or complex senior root canal—every step, option, and aftercare plan
            is explained clearly so anxious patients feel completely at ease.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {CLINIC_HIGHLIGHTS.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#D0EFF5] bg-white p-4 shadow-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ECFEFF] text-[#0E7490]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-[#0F2933]">
                      {item.label}
                    </h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569]">{item.detail}</p>
                </div>
              );
            })}
          </div>

          <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
            {[
              'Strict clinical hygiene & sterile instrumentation',
              'Calm, reassuring care for 90+ senior patients',
              'Transparent diagnosis with clear visual guidance',
              'Modern ergonomic dental suite & wall-mounted monitor',
            ].map((bullet) => (
              <li key={bullet} className="flex items-center gap-2 text-sm text-[#0F2933]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D1FAE5] text-[#047857]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
