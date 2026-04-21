"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Truck, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function DeliveryForm() {
  const t = useTranslations("restaurant.delivery");
  const tc = useTranslations("common");
  const [form, setForm] = useState({
    address: "",
    phone: "",
    comment: "",
  });
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.address || !form.phone) return;
    setTimeout(() => {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
    }, 400);
  }

  return (
    <AnimatedSection className="py-24 md:py-32">
      <Container size="narrow">
        <div className="grid lg:grid-cols-5 gap-14 lg:gap-20">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow={tc("order")}
              title={t("title")}
              lead={t("lead")}
            />
          </div>

          <form onSubmit={onSubmit} className="lg:col-span-3 space-y-6">
            <label className="block">
              <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                {t("addressPlaceholder")}
                <span className="text-zerno-gold ml-1">*</span>
              </span>
              <input
                type="text"
                required
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="г. Челябинск, ул. …"
                className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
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
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+7 (___) ___-__-__"
                className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
              />
            </label>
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
              {t("submit")}
              <Truck className="w-4 h-4" />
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
