"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Ticket, Check, Minus, Plus } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { formatPriceRub, cn } from "@/lib/utils";

const prices: Record<"adult" | "child" | "family", number> = {
  adult: 600,
  child: 300,
  family: 1500,
};

export default function TicketForm() {
  const t = useTranslations("museum");
  const tc = useTranslations("common");
  const [type, setType] = useState<"adult" | "child" | "family">("adult");
  const [date, setDate] = useState("");
  const [qty, setQty] = useState(2);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const total = prices[type] * qty;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!date || !email) return;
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
              eyebrow={tc("buy")}
              title={t("ticketTitle")}
              lead={t("ticketLead")}
            />
            <ul className="mt-10 pt-8 border-t border-zerno-surface-light text-sm space-y-2 text-zerno-text-muted">
              <li>{t("info.hours")}</li>
              <li>{t("info.closed")}</li>
              <li>{t("info.duration")}</li>
            </ul>
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 space-y-8">
            <fieldset>
              <legend className="text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-4">
                {t("ticketType")}
              </legend>
              <div className="grid grid-cols-3 gap-3">
                {(["adult", "child", "family"] as const).map((k) => (
                  <button
                    type="button"
                    key={k}
                    onClick={() => setType(k)}
                    className={cn(
                      "rounded-lg border px-4 py-4 text-left transition-all",
                      type === k
                        ? "border-zerno-gold bg-zerno-gold/10"
                        : "border-zerno-surface-light hover:border-zerno-gold/50"
                    )}
                  >
                    <span className="block text-sm font-medium text-zerno-text">
                      {t(k)}
                    </span>
                    <span className="block text-xs text-zerno-gold mt-2">
                      {formatPriceRub(prices[k])}
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="grid md:grid-cols-2 gap-6">
              <label className="block">
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("date")}
                </span>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
                />
              </label>

              <div>
                <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                  {tc("guests")}
                </span>
                <div className="flex items-center gap-4 border-b border-zerno-surface-light pb-3">
                  <button
                    type="button"
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="w-9 h-9 rounded-full border border-zerno-surface-light hover:border-zerno-gold/60 text-zerno-text-muted hover:text-zerno-gold transition-colors flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="flex-1 text-center font-display text-2xl text-zerno-gold">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty(Math.min(10, qty + 1))}
                    className="w-9 h-9 rounded-full border border-zerno-surface-light hover:border-zerno-gold/60 text-zerno-text-muted hover:text-zerno-gold transition-colors flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <label className="block">
              <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                {tc("email")}
                <span className="text-zerno-gold ml-1">*</span>
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-5 pt-4 border-t border-zerno-surface-light">
              <div>
                <p className="text-xs tracking-[0.25em] uppercase text-zerno-text-muted">
                  {tc("price")}
                </p>
                <p className="mt-1 font-display text-4xl text-zerno-gold">
                  {formatPriceRub(total)}
                </p>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-3 rounded-full bg-zerno-gold text-zerno-bg px-8 py-4 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors shadow-[0_10px_30px_-10px_rgba(200,169,110,0.6)]"
              >
                {t("ticketSubmit")}
                <Ticket className="w-4 h-4" />
              </button>
            </div>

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
