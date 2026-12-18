import React, { useEffect, useState } from 'react';
import {
  CalendarCheck2,
  Car,
  Clock,
  CreditCard,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_HOURS, CLINIC_INFO, TREATMENTS } from '../data/clinicData';

interface BookingAndVisitSectionProps {
  preselectedTreatment: string;
}

export const BookingAndVisitSection: React.FC<BookingAndVisitSectionProps> = ({
  preselectedTreatment,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(preselectedTreatment || TREATMENTS[0].title);
  const [preferredSlot, setPreferredSlot] = useState('Morning (10:00 AM – 1:30 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTreatment) {
      setTreatment(preselectedTreatment);
    }
  }, [preselectedTreatment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!name.trim()) {
      setError('Please enter the patient name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappConfirmUrl = `https://wa.me/917276784546?text=${encodeURIComponent(
    `Hello Pro Dentist Dental Care & Implant Centre (Dr. Pooja Jagtap Chavan), I would like to schedule an appointment.\n` +
      `Patient Name: ${name || 'Patient'}\n` +
      `Phone: ${phone || 'Not provided'}\n` +
      `Treatment: ${treatment}\n` +
      `Preferred Slot: ${preferredSlot}` +
      (notes.trim() ? `\nNotes: ${notes.trim()}` : '')
  )}`;

  return (
    <section
      id="visit"
      className="scroll-mt-20 border-t border-[#D0EFF5] bg-[#F4FCFE] py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-stretch gap-6 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div id="book-appointment" className="scroll-mt-24 flex flex-col lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-3xl border border-[#CBEBF2] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <span className="inline-flex items-center rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#047857] ring-1 ring-[#D1FAE5]">
                Appointments Recommended
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0F2933]">
                Schedule a Clinical Consultation
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Request a consultation slot below and send it straight to our clinic desk via
                WhatsApp, or call{' '}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-[#0E7490] underline decoration-[#A5F3FC] underline-offset-4 hover:text-[#0891B2]"
                >
                  {CLINIC_INFO.phoneDisplay}
                </a>{' '}
                for immediate scheduling.
              </p>

              {submitted ? (
                <div
                  className="mt-6 rounded-2xl border border-[#A7F3D0] bg-[#ECFDF5] p-6"
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    <CalendarCheck2
                      className="mt-0.5 h-6 w-6 shrink-0 text-[#047857]"
                      aria-hidden="true"
                    />
                    <div className="w-full">
                      <h3 className="font-display text-lg font-bold text-[#064E3B]">
                        Appointment Summary Ready
                      </h3>
                      <p className="mt-1 text-sm text-[#065F46]">
                        Thank you, <strong>{name}</strong>. Send your pre-filled request on
                        WhatsApp or call the clinic directly to confirm your time slot.
                      </p>
                      <dl className="mt-4 grid gap-3 rounded-xl bg-white/90 p-4 text-xs text-[#0F2933] sm:grid-cols-2">
                        <div>
                          <dt className="font-semibold text-[#475569]">Patient</dt>
                          <dd className="mt-0.5 font-semibold">{name}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#475569]">Mobile</dt>
                          <dd className="mt-0.5 font-semibold">{phone}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#475569]">Treatment</dt>
                          <dd className="mt-0.5 font-semibold">{treatment}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-[#475569]">Preferred Slot</dt>
                          <dd className="mt-0.5 font-semibold">{preferredSlot}</dd>
                        </div>
                      </dl>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={whatsappConfirmUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#065F46]"
                        >
                          <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmitted(false)}
                          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-xl border border-[#A7F3D0] bg-white px-4 py-2.5 text-sm font-semibold text-[#065F46] hover:bg-[#F0FDF4]"
                        >
                          Edit Details
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-sm font-semibold text-[#0F2933]"
                      >
                        Patient Full Name
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter patient's full name"
                        required
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2933] placeholder:text-[#94A3B8] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-sm font-semibold text-[#0F2933]"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter 10-digit mobile number"
                        required
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2933] placeholder:text-[#94A3B8] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="treatment-select"
                        className="block text-sm font-semibold text-[#0F2933]"
                      >
                        Treatment / Concern
                      </label>
                      <select
                        id="treatment-select"
                        value={treatment}
                        onChange={(e) => setTreatment(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2933] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t.id} value={t.title}>
                            {t.title}
                          </option>
                        ))}
                        <option value="Routine Checkup & Consultation">
                          Routine Checkup &amp; Consultation
                        </option>
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="preferred-slot"
                        className="block text-sm font-semibold text-[#0F2933]"
                      >
                        Preferred Time (Mon–Sat)
                      </label>
                      <select
                        id="preferred-slot"
                        value={preferredSlot}
                        onChange={(e) => setPreferredSlot(e.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2933] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                      >
                        <option value="Morning (10:00 AM – 1:30 PM)">
                          Morning (10:00 AM – 1:30 PM)
                        </option>
                        <option value="Afternoon (1:30 PM – 5:00 PM)">
                          Afternoon (1:30 PM – 5:00 PM)
                        </option>
                        <option value="Evening (5:00 PM – 8:00 PM)">
                          Evening (5:00 PM – 8:00 PM)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="patient-notes"
                      className="block text-sm font-semibold text-[#0F2933]"
                    >
                      Symptoms or Notes (Optional)
                    </label>
                    <textarea
                      id="patient-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share any tooth sensitivity, discomfort, or questions for Dr. Pooja Jagtap Chavan..."
                      className="mt-1.5 w-full rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0F2933] placeholder:text-[#94A3B8] focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]/20"
                    />
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
                    <button
                      type="submit"
                      className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#047857] px-6 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#065F46] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#047857] focus-visible:ring-offset-2"
                    >
                      <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Request Appointment</span>
                    </button>
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#BAE6FD] bg-[#F0FDFF] px-5 text-sm font-semibold text-[#0E7490] hover:bg-[#E0F7FA]"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Call {CLINIC_INFO.phoneDisplay}</span>
                    </a>
                  </div>
                </form>
              )}
            </div>

            <div className="mt-6 grid gap-3 border-t border-[#E6F4F8] pt-5 sm:grid-cols-3">
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F8FEFF] p-3">
                <Car className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0F2933]">Free Parking</p>
                  <p className="text-[11px] text-[#475569]">On-site at Silicon Centre</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F8FEFF] p-3">
                <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0F2933]">NFC &amp; UPI</p>
                  <p className="text-[11px] text-[#475569]">Contactless payments</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-xl bg-[#F8FEFF] p-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold text-[#0F2933]">Sterile Care</p>
                  <p className="text-[11px] text-[#475569]">Unhurried 1-on-1 visits</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <div className="rounded-3xl border border-[#CBEBF2] bg-white p-6 shadow-sm sm:p-7">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0E7490]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-[#0F2933]">
                  Clinic Address &amp; Directions
                </h3>
                <address className="mt-2 not-italic text-sm leading-relaxed text-[#334E58]">
                  <p className="font-semibold text-[#0F2933]">{CLINIC_INFO.addressLine1}</p>
                  <p>{CLINIC_INFO.addressLine2}</p>
                  <p>{CLINIC_INFO.addressLine3}</p>
                  <p className="mt-1 text-xs font-medium text-[#0E7490]">
                    Google Plus Code: {CLINIC_INFO.plusCode}
                  </p>
                </address>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={CLINIC_INFO.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0E7490] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#155E75]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-3xl border border-[#CBEBF2] bg-white p-6 shadow-sm sm:p-7">
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#ECFEFF] text-[#0E7490]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#0F2933]">Opening Hours</h3>
                  <p className="text-xs text-[#475569]">
                    Free on-site parking at Silicon Business Centre
                  </p>
                </div>
              </div>

              <dl className="mt-4 divide-y divide-[#EEF7FA] text-sm">
                {CLINIC_HOURS.map((row) => (
                  <div key={row.day} className="flex items-center justify-between py-2.5">
                    <dt className="font-medium text-[#0F2933]">{row.day}</dt>
                    <dd
                      className={`font-semibold ${
                        row.isOpen ? 'text-[#047857]' : 'text-[#64748B]'
                      }`}
                    >
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
