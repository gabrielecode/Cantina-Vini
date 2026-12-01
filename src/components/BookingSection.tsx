import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Mail, Minus, Plus, X } from 'lucide-react';
import type {
  ExperienceId,
  ExperienceItem,
  Language,
  WineItem,
  WineryCopy,
} from '../types/winery';
import { PREMIUM_EASE } from './HandDrawnProcessIcons';

interface BookingSectionProps {
  copy: WineryCopy['booking'];
  experiences: ExperienceItem[];
  selectedExperienceId: ExperienceId;
  onSelectExperience: (id: ExperienceId) => void;
  wines: WineItem[];
  reservedWineIds: string[];
  onRemoveWine: (wineId: string) => void;
  uiLanguage: Language;
}

const TIME_SLOTS = ['10:30', '14:30', '17:00'] as const;

const HOST_LANGUAGES: { code: Language; label: string }[] = [
  { code: 'it', label: 'Italiano' },
  { code: 'de', label: 'Deutsch' },
  { code: 'en', label: 'English' },
];

function getDefaultDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 4);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookingSection({
  copy,
  experiences,
  selectedExperienceId,
  onSelectExperience,
  wines,
  reservedWineIds,
  onRemoveWine,
  uiLanguage,
}: BookingSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const [date, setDate] = useState<string>(getDefaultDateString);
  const [timeSlot, setTimeSlot] = useState<string>('14:30');
  const [guests, setGuests] = useState<number>(2);
  const [tastingLang, setTastingLang] = useState<Language>(uiLanguage);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [trainPickup, setTrainPickup] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shakeTrigger, setShakeTrigger] = useState<number>(0);
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  const selectedExperience =
    experiences.find((e) => e.id === selectedExperienceId) ?? experiences[0];

  const reservedWines = useMemo(
    () => wines.filter((w) => reservedWineIds.includes(w.id)),
    [wines, reservedWineIds]
  );

  const tastingTotal = selectedExperience.pricePerGuest * guests;
  const bottlesTotal = reservedWines.reduce((sum, w) => sum + w.priceChf, 0);
  const grandTotal = tastingTotal + bottlesTotal;

  const todayIso = useMemo(() => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }, []);

  const buildMailtoUrl = (refCode: string) => {
    const subject = `[Tenuta Valmara] ${selectedExperience.title} — ${date} (${refCode})`;
    const langLabel =
      HOST_LANGUAGES.find((l) => l.code === tastingLang)?.label ?? tastingLang;
    const lines = [
      `Reference: ${refCode}`,
      `Experience: ${selectedExperience.title}`,
      `Date & Time: ${date} at ${timeSlot}`,
      `Guests: ${guests}`,
      `Tasting Language: ${langLabel}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      `Mendrisio SBB Pickup: ${trainPickup ? 'Yes' : 'No'}`,
      reservedWines.length > 0
        ? `Cellar Pickup Bottles: ${reservedWines.map((w) => `${w.name} (${w.vintage})`).join(', ')}`
        : null,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
      `Estimated Total: CHF ${grandTotal}`,
    ].filter(Boolean);

    return `mailto:info@sititicino.ch?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (name.trim().length < 2) {
      nextErrors.name = copy.errors.name;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = copy.errors.email;
    }
    if (!date) {
      nextErrors.date = copy.errors.date;
    } else if (date < todayIso) {
      nextErrors.date = copy.errors.pastDate;
    }
    if (guests < 2 || guests > 12) {
      nextErrors.guests = copy.errors.guests;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setShakeTrigger((prev) => prev + 1);
      return;
    }

    setErrors({});
    const code = `TV-${new Date().getFullYear()}-${String(
      Math.floor(1000 + Math.random() * 8999)
    )}`;
    setConfirmedRef(code);

    const mailtoLink = document.createElement('a');
    mailtoLink.href = buildMailtoUrl(code);
    mailtoLink.click();
  };

  return (
    <section
      id="book"
      className="bg-[#FFFFFF] border-t border-[#BCA38E]/30 py-16 md:py-24"
    >
      <div className="max-w-[1000px] mx-auto px-6 md:px-10">
        <div
          className="border border-[#BCA38E]/50 p-6 sm:p-10 md:p-12"
          style={{
            background:
              'linear-gradient(135deg, #FFFFFF 0%, rgba(236, 233, 195, 0.42) 100%)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Emotional Copy + Estate Logistics */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#615740] mb-3">
                  {copy.kicker}
                </p>
                <h2 className="font-serif text-[28px] md:text-[32px] font-bold leading-[1.12] text-[#12140D] mb-4">
                  {copy.title}
                </h2>
                <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#12140D]/85">
                  {copy.subtitle}
                </p>
              </div>

              <div className="border-t border-[#BCA38E]/50 pt-6">
                <h3 className="font-serif text-[18px] font-semibold text-[#12140D] mb-4">
                  {copy.hospitalityTitle}
                </h3>
                <dl className="space-y-3.5 text-[13px]">
                  {copy.hospitalityNotes.map((item) => {
                    const hasEmail = item.value.includes('info@sititicino.ch');
                    return (
                      <div key={item.label}>
                        <dt className="text-[11px] uppercase tracking-[0.05em] text-[#615740]">
                          {item.label}
                        </dt>
                        <dd className="text-[#12140D] mt-0.5 leading-[1.45]">
                          {hasEmail ? (
                            <a
                              href="mailto:info@sititicino.ch"
                              className="underline decoration-[#BCA38E] underline-offset-4 hover:text-[#5B1E28] transition-colors"
                            >
                              {item.value}
                            </a>
                          ) : (
                            item.value
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </div>

            {/* Right Column: Prominent Booking Form or Confirmation State */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#BCA38E]/50 p-6 sm:p-8">
              {confirmedRef ? (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-2.5 text-[#5B1E28]">
                    <span className="w-7 h-7 rounded-full bg-[#ECE9C3] flex items-center justify-center">
                      <Check className="w-4 h-4 text-[#12140D]" aria-hidden="true" />
                    </span>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.06em]">
                      {copy.confirmation.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-[24px] font-bold text-[#12140D] mb-2">
                      {copy.confirmation.title}
                    </h3>
                    <p className="text-[14px] leading-[1.6] text-[#615740]">
                      {copy.confirmation.subtitle}
                    </p>
                  </div>

                  <dl className="border-y border-[#BCA38E]/40 py-5 space-y-3 text-[13px]">
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#615740]">{copy.confirmation.referenceLabel}</dt>
                      <dd className="font-semibold tabular-nums text-[#12140D]">
                        {confirmedRef}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#615740]">{copy.confirmation.experienceLabel}</dt>
                      <dd className="font-medium text-[#12140D] text-right">
                        {selectedExperience.title}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#615740]">{copy.confirmation.dateTimeLabel}</dt>
                      <dd className="tabular-nums text-[#12140D]">
                        {date} · {timeSlot}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#615740]">{copy.confirmation.guestsLabel}</dt>
                      <dd className="tabular-nums text-[#12140D]">{guests}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-[#615740]">{copy.confirmation.languageLabel}</dt>
                      <dd className="text-[#12140D]">
                        {HOST_LANGUAGES.find((l) => l.code === tastingLang)?.label}
                      </dd>
                    </div>
                    {reservedWines.length > 0 && (
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#615740]">
                          {copy.confirmation.pickupBottlesLabel}
                        </dt>
                        <dd className="text-[#12140D] text-right">
                          {reservedWines.map((w) => w.name).join(', ')}
                        </dd>
                      </div>
                    )}
                    <div className="flex justify-between gap-4 pt-2 border-t border-[#BCA38E]/30">
                      <dt className="font-medium text-[#12140D]">
                        {copy.confirmation.totalLabel}
                      </dt>
                      <dd className="font-bold tabular-nums text-[15px] text-[#5B1E28]">
                        CHF {grandTotal}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoUrl(confirmedRef)}
                      className="inline-flex items-center justify-center gap-2 bg-[#000000] hover:bg-[#12140D] text-[#FFFFFF] text-[13px] font-medium h-[44px] px-6 rounded-[36px] transition-colors duration-150"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>{copy.confirmation.sendEmailButton}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setConfirmedRef(null)}
                      className="inline-flex items-center justify-center border border-[#BCA38E] hover:border-[#12140D] text-[#12140D] text-[13px] font-medium h-[44px] px-6 rounded-[36px] cursor-pointer transition-colors duration-150"
                    >
                      {copy.confirmation.modifyButton}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key={shakeTrigger}
                  onSubmit={handleSubmit}
                  noValidate
                  animate={
                    shakeTrigger > 0 && !prefersReducedMotion
                      ? { x: [0, -10, 10, -8, 6, 0] }
                      : undefined
                  }
                  transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                  className="space-y-5"
                >
                  {/* Experience Select */}
                  <div>
                    <label
                      htmlFor="booking-experience"
                      className="block text-[12px] font-medium text-[#12140D] mb-1.5"
                    >
                      {copy.fields.experience}
                    </label>
                    <select
                      id="booking-experience"
                      value={selectedExperienceId}
                      onChange={(e) =>
                        onSelectExperience(e.target.value as ExperienceId)
                      }
                      className="w-full h-[44px] px-3.5 bg-[#F4F6F7] border border-[#BCA38E]/60 text-[14px] text-[#12140D] focus:border-[#12140D] transition-colors"
                    >
                      {experiences.map((exp) => (
                        <option key={exp.id} value={exp.id}>
                          {exp.title} — CHF {exp.pricePerGuest} ({exp.duration})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Date + Arrival Time + Guest Count */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-[12px] font-medium text-[#12140D] mb-1.5"
                      >
                        {copy.fields.date}
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={date}
                        onChange={(e) => {
                          setDate(e.target.value);
                          if (errors.date) setErrors((p) => ({ ...p, date: '' }));
                        }}
                        aria-invalid={Boolean(errors.date)}
                        className={`w-full h-[44px] px-3 bg-[#F4F6F7] border text-[13px] tabular-nums text-[#12140D] ${
                          errors.date ? 'border-[#A2503B]' : 'border-[#BCA38E]/60'
                        }`}
                      />
                    </div>

                    <div>
                      <span className="block text-[12px] font-medium text-[#12140D] mb-1.5">
                        {copy.fields.time}
                      </span>
                      <div className="grid grid-cols-3 gap-1.5 h-[44px]">
                        {TIME_SLOTS.map((slot) => {
                          const active = timeSlot === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              aria-pressed={active}
                              className={`text-[12px] font-medium tabular-nums border transition-colors duration-150 cursor-pointer ${
                                active
                                  ? 'bg-[#12140D] border-[#12140D] text-[#FFFFFF]'
                                  : 'bg-[#F4F6F7] border-[#BCA38E]/60 text-[#12140D] hover:border-[#12140D]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className="block text-[12px] font-medium text-[#12140D] mb-1.5">
                        {copy.fields.guests}
                      </span>
                      <div className="h-[44px] flex items-center justify-between bg-[#F4F6F7] border border-[#BCA38E]/60 px-2">
                        <button
                          type="button"
                          aria-label="Decrease guests"
                          onClick={() => setGuests((g) => Math.max(2, g - 1))}
                          className="w-8 h-8 flex items-center justify-center text-[#12140D] hover:bg-[#ECE9C3]/60 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="text-[14px] font-semibold tabular-nums text-[#12140D]">
                          {guests}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase guests"
                          onClick={() => setGuests((g) => Math.min(12, g + 1))}
                          className="w-8 h-8 flex items-center justify-center text-[#12140D] hover:bg-[#ECE9C3]/60 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                  {errors.date && (
                    <p role="alert" className="text-[12px] text-[#A2503B]">
                      {errors.date}
                    </p>
                  )}

                  {/* Hosting Language */}
                  <div>
                    <span className="block text-[12px] font-medium text-[#12140D] mb-1.5">
                      {copy.fields.language}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {HOST_LANGUAGES.map((lang) => {
                        const active = tastingLang === lang.code;
                        return (
                          <button
                            key={lang.code}
                            type="button"
                            onClick={() => setTastingLang(lang.code)}
                            aria-pressed={active}
                            className={`h-[40px] text-[12px] font-medium border transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'bg-[#12140D] border-[#12140D] text-[#FFFFFF]'
                                : 'bg-[#F4F6F7] border-[#BCA38E]/60 text-[#12140D] hover:border-[#12140D]'
                            }`}
                          >
                            {lang.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Contact Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-[12px] font-medium text-[#12140D] mb-1.5"
                      >
                        {copy.fields.name}
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        value={name}
                        placeholder={copy.fields.namePlaceholder}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        className={`w-full h-[44px] px-3.5 bg-[#F4F6F7] border text-[14px] text-[#12140D] placeholder:text-[#615740]/60 ${
                          errors.name ? 'border-[#A2503B]' : 'border-[#BCA38E]/60'
                        }`}
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-[12px] text-[#A2503B]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-[12px] font-medium text-[#12140D] mb-1.5"
                      >
                        {copy.fields.email}
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        value={email}
                        placeholder={copy.fields.emailPlaceholder}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full h-[44px] px-3.5 bg-[#F4F6F7] border text-[14px] text-[#12140D] placeholder:text-[#615740]/60 ${
                          errors.email ? 'border-[#A2503B]' : 'border-[#BCA38E]/60'
                        }`}
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-[12px] text-[#A2503B]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Phone + SBB Train Pickup */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-[12px] font-medium text-[#12140D] mb-1.5"
                      >
                        {copy.fields.phone}
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        value={phone}
                        placeholder={copy.fields.phonePlaceholder}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full h-[44px] px-3.5 bg-[#F4F6F7] border border-[#BCA38E]/60 text-[14px] text-[#12140D] placeholder:text-[#615740]/60"
                      />
                    </div>

                    <label className="flex items-center gap-2.5 h-[44px] px-3.5 bg-[#F4F6F7] border border-[#BCA38E]/60 cursor-pointer text-[12px] text-[#12140D]">
                      <input
                        type="checkbox"
                        checked={trainPickup}
                        onChange={(e) => setTrainPickup(e.target.checked)}
                        className="w-4 h-4 accent-[#5B1E28]"
                      />
                      <span>{copy.fields.trainPickup}</span>
                    </label>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-[12px] font-medium text-[#12140D] mb-1.5"
                    >
                      {copy.fields.notes}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={2}
                      value={notes}
                      placeholder={copy.fields.notesPlaceholder}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full p-3.5 bg-[#F4F6F7] border border-[#BCA38E]/60 text-[14px] text-[#12140D] placeholder:text-[#615740]/60 resize-none"
                    />
                  </div>

                  {/* Pre-selected Cellar Pickup Bottles */}
                  {reservedWines.length > 0 && (
                    <div className="bg-[#ECE9C3]/45 border border-[#BCA38E]/50 p-3.5 space-y-2">
                      <p className="text-[11px] font-medium uppercase tracking-[0.05em] text-[#615740]">
                        {copy.fields.cellarPreorder}
                      </p>
                      <ul className="space-y-1.5">
                        {reservedWines.map((wine) => (
                          <li
                            key={wine.id}
                            className="flex items-center justify-between gap-3 text-[13px] text-[#12140D]"
                          >
                            <span>
                              {wine.name} ({wine.vintage}) ·{' '}
                              <span className="tabular-nums font-medium">
                                CHF {wine.priceChf}
                              </span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveWine(wine.id)}
                              aria-label={`${copy.fields.removeBottle} ${wine.name}`}
                              className="inline-flex items-center gap-1 text-[11px] text-[#615740] hover:text-[#12140D] cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{copy.fields.removeBottle}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Summary Bar + Primary Pill Submit */}
                  <div className="pt-4 border-t border-[#BCA38E]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-[12px] text-[#615740]">
                        {copy.summary.totalEstimate}
                      </p>
                      <p className="font-serif text-[22px] font-bold tabular-nums text-[#12140D]">
                        CHF {grandTotal}
                      </p>
                      <p className="text-[11px] text-[#615740]">
                        {copy.summary.payableAtEstate}
                      </p>
                    </div>

                    <motion.button
                      type="submit"
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.015 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      transition={{ duration: 0.15, ease: PREMIUM_EASE }}
                      className="inline-flex items-center justify-center bg-[#000000] hover:bg-[#12140D] text-[#FFFFFF] text-[14px] font-medium h-[54px] px-8 rounded-[36px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150"
                    >
                      {copy.summary.cta}
                    </motion.button>
                  </div>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
