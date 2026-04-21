"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { cn } from "@/lib/utils";

type EventType =
  | "conference"
  | "wedding"
  | "presentation"
  | "private"
  | "other";

const TYPES: EventType[] = [
  "conference",
  "wedding",
  "presentation",
  "private",
  "other",
];

export default function BookingForm() {
  const t = useTranslations("conference");
  const tc = useTranslations("common");
  const [eventType, setEventType] = useState<EventType>("conference");
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    guests: "100",
    comment: "",
  });
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setTimeout(() => {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    }, 400);
  }

  return (
    <AnimatedSection className="py-24 md:py-32 bg-zerno-surface/40 border-y border-zerno-surface-light">
      <Container size="narrow">
        <div className="grid lg:grid-cols-5 gap-14 lg:gap-20">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow={tc("book")}
              title={t("bookingTitle")}
              lead={t("bookingLead")}
            />
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 space-y-8">
            <fieldset>
              <legend className="text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-4">
                {t("eventType")}
              </legend>
              <div className="flex flex-wrap gap-2.5">
                {TYPES.map((k) => (
                  <button
                    type="button"
                    key={k}
                    onClick={() => setEventType(k)}
                    className={cn(
                      "rounded-full border px-5 py-2.5 text-sm tracking-wider transition-all",
                      eventType === k
                        ? "bg-zerno-gold border-zerno-gold text-zerno-bg"
                        : "border-zerno-surface-light text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60"
                    )}
                  >
                    {t(`eventTypes.${k}`)}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid md:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("name")}
                  <span className="text-zerno-gold ml-1">*</span>
                </span>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
                />
              </label>
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("phone")}
                  <span className="text-zerno-gold ml-1">*</span>
                </span>
                <input
                  required
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
                />
              </label>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("date")}
                </span>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
                />
              </label>
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("guests")}
                </span>
                <input
                  type="number"
                  min={10}
                  max={250}
                  value={form.guests}
                  onChange={(e) =>
                    setForm({ ...form, guests: e.target.value })
                  }
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                {tc("comment")}
              </span>
              <textarea
                rows={3}
                value={form.comment}
                onChange={(e) => setForm({ ...form, comment: e.target.value })}
                className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text resize-none"
              />
            </label>

            <button
              type="submit"
              className="inline-flex items-center gap-3 rounded-full bg-zerno-gold text-zerno-bg px-8 py-4 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors shadow-[0_10px_30px_-10px_rgba(200,169,110,0.6)]"
            >
              {tc("submit")}
              <Send className="w-4 h-4" />
            </button>

            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 rounded-lg border border-zerno-gold/40 bg-zerno-gold/10 px-5 py-4"
              >
                <Check className="w-5 h-5 text-zerno-gold shrink-0" />
                <div>
                  <p className="text-zerno-gold font-medium">{tc("success")}</p>
                  <p className="text-sm text-zerno-text-muted">
                    {tc("successDesc")}
                  </p>
                </div>
              </motion.div>
            )}
          </form>
        </div>
      </Container>
    </AnimatedSection>
  );
}
