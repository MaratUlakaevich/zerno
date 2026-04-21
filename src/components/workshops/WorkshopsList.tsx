"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";
import { workshops } from "@/data/workshops";
import WorkshopCard from "./WorkshopCard";

export default function WorkshopsList() {
  const t = useTranslations("workshops");
  const tc = useTranslations("common");
  const [signUpOpen, setSignUpOpen] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setTimeout(() => {
      setSent(true);
      setTimeout(() => {
        setSent(false);
        setSignUpOpen(null);
        setForm({ name: "", phone: "" });
      }, 2000);
    }, 400);
  }

  return (
    <>
      <AnimatedSection className="py-24 md:py-32">
        <Container>
          <SectionHeading title={t("upcoming")} />
          <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workshops.map((w) => (
              <li key={w.id}>
                <WorkshopCard
                  workshop={w}
                  onSignUp={(id) => setSignUpOpen(id)}
                />
              </li>
            ))}
          </ul>
        </Container>
      </AnimatedSection>

      <AnimatePresence>
        {signUpOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSignUpOpen(null)}
              className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-5"
            >
              <div className="relative w-full max-w-md bg-zerno-surface border border-zerno-surface-light rounded-lg p-8 shadow-2xl">
                <button
                  type="button"
                  onClick={() => setSignUpOpen(null)}
                  aria-label={tc("close")}
                  className="absolute top-4 right-4 p-2 text-zerno-text-muted hover:text-zerno-gold transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <h3 className="font-display text-3xl text-zerno-text">
                  {t("signUp")}
                </h3>
                <p className="mt-2 text-sm text-zerno-text-muted">
                  {workshops.find((w) => w.id === signUpOpen)
                    ? "Оставьте контакт — и мы пришлём подтверждение"
                    : ""}
                </p>
                <form onSubmit={onSubmit} className="mt-8 space-y-5">
                  <label className="block">
                    <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                      {tc("name")}
                    </span>
                    <input
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm({ ...form, name: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
                      {tc("phone")}
                    </span>
                    <input
                      required
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      value={form.phone}
                      onChange={(e) =>
                        setForm({ ...form, phone: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
                    />
                  </label>
                  <button
                    type="submit"
                    className="w-full rounded-full bg-zerno-gold text-zerno-bg py-3.5 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors"
                  >
                    {tc("submit")}
                  </button>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-3 rounded-lg border border-zerno-gold/40 bg-zerno-gold/10 px-4 py-3"
                    >
                      <Check className="w-5 h-5 text-zerno-gold shrink-0" />
                      <p className="text-sm text-zerno-gold">{tc("success")}</p>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
