"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/shared/SectionHeading";
import AnimatedSection from "@/components/shared/AnimatedSection";

export default function ContactSection() {
  const t = useTranslations("home.contact");
  const tc = useTranslations("common");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    comment: "",
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>(
    {}
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: typeof errors = {};
    if (!form.name.trim()) next.name = tc("required");
    if (!form.phone.trim()) next.phone = tc("required");
    if (form.email && !/.+@.+\..+/.test(form.email))
      next.email = tc("invalidEmail");
    setErrors(next);
    if (Object.keys(next).length) return;

    setTimeout(() => {
      setSent(true);
      setForm({ name: "", phone: "", email: "", comment: "" });
      setTimeout(() => setSent(false), 4000);
    }, 500);
  }

  return (
    <AnimatedSection className="relative py-24 md:py-36 border-t border-zerno-surface-light">
      <Container size="narrow">
        <div className="grid lg:grid-cols-5 gap-14 lg:gap-20">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow={t("eyebrow")}
              title={t("title")}
              lead={t("lead")}
            />
            <div className="mt-10 pt-8 border-t border-zerno-surface-light space-y-3 text-zerno-text-muted">
              <p className="text-sm tracking-wider uppercase text-zerno-gold">
                +7 (351) 200-00-00
              </p>
              <p className="text-sm">hello@zerno-space.ru</p>
            </div>
          </div>

          <form
            onSubmit={onSubmit}
            className="lg:col-span-3 space-y-6 relative"
            noValidate
          >
            <Field
              label={tc("name")}
              placeholder={t("namePlaceholder")}
              value={form.name}
              onChange={(v) => setForm({ ...form, name: v })}
              error={errors.name}
              required
            />
            <div className="grid md:grid-cols-2 gap-6">
              <Field
                label={tc("phone")}
                placeholder={t("phonePlaceholder")}
                value={form.phone}
                onChange={(v) => setForm({ ...form, phone: v })}
                error={errors.phone}
                required
              />
              <Field
                label={tc("email")}
                placeholder={t("emailPlaceholder")}
                value={form.email}
                onChange={(v) => setForm({ ...form, email: v })}
                error={errors.email}
                type="email"
              />
            </div>
            <Field
              label={tc("comment")}
              placeholder={t("commentPlaceholder")}
              value={form.comment}
              onChange={(v) => setForm({ ...form, comment: v })}
              textarea
            />

            <button
              type="submit"
              className="inline-flex items-center gap-3 rounded-full bg-zerno-gold text-zerno-bg px-8 py-4 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors shadow-[0_10px_30px_-10px_rgba(200,169,110,0.6)]"
            >
              {t("submit")}
              <Send className="w-4 h-4" />
            </button>

            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 flex items-center gap-3 rounded-lg border border-zerno-gold/40 bg-zerno-gold/10 px-5 py-4"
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

function Field({
  label,
  value,
  onChange,
  placeholder,
  required,
  type = "text",
  textarea,
  error,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  type?: "text" | "email" | "tel";
  textarea?: boolean;
  error?: string;
}) {
  const shared =
    "w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50 transition-colors";
  return (
    <label className="block">
      <span className="block text-xs tracking-[0.25em] uppercase text-zerno-text-muted mb-2">
        {label}
        {required && <span className="text-zerno-gold ml-1">*</span>}
      </span>
      {textarea ? (
        <textarea
          rows={3}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${shared} resize-none`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={shared}
        />
      )}
      {error && <span className="block mt-2 text-sm text-red-400">{error}</span>}
    </label>
  );
}
