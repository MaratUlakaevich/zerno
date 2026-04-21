"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Calendar, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function ReservationForm() {
  const t = useTranslations("restaurant.reservation");
  const tc = useTranslations("common");
  const [form, setForm] = useState({
    date: "",
    time: "",
    guests: "2",
    name: "",
    phone: "",
  });
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.date || !form.time || !form.name || !form.phone) return;
    setTimeout(() => {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    }, 400);
  }

  const times = [
    "12:00", "13:00", "14:00", "18:00", "19:00", "20:00", "21:00",
  ];

  return (
    <AnimatedSection className="py-24 md:py-32 bg-zerno-surface/40 border-y border-zerno-surface-light">
      <Container size="narrow">
        <div className="grid lg:grid-cols-5 gap-14 lg:gap-20">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow={tc("book")}
              title={t("title")}
              lead={t("lead")}
            />
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("date")}
                  <span className="text-zerno-gold ml-1">*</span>
                </span>
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
                />
              </label>
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("time")}
                  <span className="text-zerno-gold ml-1">*</span>
                </span>
                <select
                  required
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text appearance-none"
                >
                  <option value="" className="bg-zerno-surface">
                    {t("timePlaceholder")}
                  </option>
                  {times.map((h) => (
                    <option key={h} value={h} className="bg-zerno-surface">
                      {h}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="block">
              <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                {tc("guests")}
              </span>
              <select
                value={form.guests}
                onChange={(e) => setForm({ ...form, guests: e.target.value })}
                className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text appearance-none"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n} className="bg-zerno-surface">
                    {n}
                  </option>
                ))}
              </select>
            </label>

            <div className="grid md:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("name")}
                  <span className="text-zerno-gold ml-1">*</span>
                </span>
                <input
                  type="text"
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
                  type="tel"
                  required
                  placeholder="+7 (___) ___-__-__"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
                />
              </label>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-3 rounded-full bg-zerno-gold text-zerno-bg px-8 py-4 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors shadow-[0_10px_30px_-10px_rgba(200,169,110,0.6)]"
            >
              {t("submit")}
              <Calendar className="w-4 h-4" />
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
