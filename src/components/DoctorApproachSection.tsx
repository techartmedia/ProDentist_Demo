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
      <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="flex flex-col lg:col-span-5">
          <div className="flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#CBEBF2] bg-white p-3 shadow-lg shadow-[#0E7490]/10">
            <div className="flex-1 overflow-hidden rounded-2xl">
              <img
                src="/images/dr-pooja-consultation.jpg"
                alt="Dr. Pooja Jagtap Chavan explaining a gentle dental treatment plan to a patient"
                className="h-full min-h-[260px] w-full object-cover object-top"
              />
            </div>

            <div className="mt-3 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#ECFEFF] px-4 py-3">
                <div>
                  <p className="font-display text-base font-bold text-[#0F2933]">
                    {CLINIC_INFO.doctorName}
                  </p>
                  <p className="text-xs font-medium text-[#0E7490]">
                    {CLINIC_INFO.doctorRole}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#047857] ring-1 ring-[#D1FAE5]">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Women-Owned</span>
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 px-1 pb-1 text-xs">
                <div className="rounded-xl border border-[#E6F4F8] bg-[#F8FEFF] px-3 py-2.5">
                  <p className="font-semibold text-[#475569]">Google Rating</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#0F2933]">
                    5.0 ★ (33 Reviews)
                  </p>
                </div>
                <div className="rounded-xl border border-[#E6F4F8] bg-[#F8FEFF] px-3 py-2.5">
                  <p className="font-semibold text-[#475569]">Practice Focus</p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[#0F2933]">
                    Implants &amp; Painless RCT
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <span className="inline-flex items-center rounded-full bg-[#ECFEFF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0E7490] ring-1 ring-[#A5F3FC]">
              Lead Clinician &amp; Practice
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2933] sm:text-4xl">
              Clinical Precision &amp; Patient-First Oral Care
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334E58]">
              Patients across Indiranagar and Pathardi Phata consistently commend{' '}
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
                    className="flex h-full flex-col rounded-2xl border border-[#D0EFF5] bg-white p-4 shadow-xs"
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
          </div>

          <ul className="mt-7 grid gap-x-6 gap-y-3 border-t border-[#E6F4F8] pt-6 sm:grid-cols-2">
            {[
              'Strict clinical hygiene & sterile tools',
              'Gentle care for 90+ senior patients',
              'Clear diagnosis & visual guidance',
              'Modern suite & diagnostic monitor',
            ].map((bullet) => (
              <li key={bullet} className="flex items-center gap-2.5 text-sm font-medium text-[#0F2933]">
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
