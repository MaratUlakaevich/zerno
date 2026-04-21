"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { navItems } from "./nav-items";
import { Camera, Send, Phone, Mail, MapPin, Clock, Play } from "lucide-react";

export default function Footer() {
  const t = useTranslations("nav");
  const tf = useTranslations("footer");
  const tc = useTranslations("common");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function onSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setTimeout(() => {
      setSent(true);
      setEmail("");
      setTimeout(() => setSent(false), 3500);
    }, 400);
  }

  return (
    <footer className="relative mt-24 border-t border-zerno-surface-light bg-zerno-bg">
      <div className="container mx-auto max-w-[1400px] px-5 lg:px-10 py-16 lg:py-20">
        <div className="grid gap-12 lg:gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="w-11 h-11 rounded-full border border-zerno-gold/60 flex items-center justify-center text-zerno-gold font-display text-xl">
                З
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-2xl text-zerno-gold">
                  {tc("brand")}
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-zerno-text-muted mt-1.5">
                  {tc("tagline")}
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-md font-accent text-lg text-zerno-text-muted leading-relaxed">
              {tf("about")}
            </p>

            <form onSubmit={onSubscribe} className="mt-8 max-w-md">
              <label className="block text-xs tracking-[0.3em] uppercase text-zerno-gold mb-3">
                {tf("subscribeTitle")}
              </label>
              <div className="flex items-center gap-3 border-b border-zerno-surface-light focus-within:border-zerno-gold transition-colors">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={tf("subscribePlaceholder")}
                  className="flex-1 bg-transparent py-3 outline-none text-zerno-text placeholder:text-zerno-text-muted/60"
                />
                <button
                  type="submit"
                  aria-label={tf("subscribe")}
                  className="p-2 text-zerno-gold hover:text-zerno-gold-light transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {sent && (
                <p className="mt-3 text-sm text-zerno-gold animate-pulse">
                  {tc("success")}
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-xl text-zerno-text mb-6">
              {tf("navigation")}
            </h3>
            <ul className="space-y-3">
              {navItems
                .filter((i) => i.key !== "home")
                .map(({ key, href }) => (
                  <li key={key}>
                    <Link
                      href={href}
                      className="text-zerno-text-muted hover:text-zerno-gold transition-colors"
                    >
                      {t(key)}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-display text-xl text-zerno-text mb-6">
              {tf("contactsTitle")}
            </h3>
            <ul className="space-y-4 text-zerno-text-muted">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-zerno-gold mt-1 shrink-0" />
                <span>{tf("address")}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-zerno-gold mt-1 shrink-0" />
                <span>{tf("hours")}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-zerno-gold mt-1 shrink-0" />
                <a
                  href="tel:+73512000000"
                  className="hover:text-zerno-gold transition-colors"
                >
                  +7 (351) 200-00-00
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-zerno-gold mt-1 shrink-0" />
                <a
                  href="mailto:hello@zerno-space.ru"
                  className="hover:text-zerno-gold transition-colors"
                >
                  hello@zerno-space.ru
                </a>
              </li>
            </ul>

            <div className="mt-8">
              <p className="text-xs tracking-[0.3em] uppercase text-zerno-gold mb-4">
                {tf("follow")}
              </p>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Camera, href: "https://instagram.com", label: "Instagram" },
                  { Icon: Play, href: "https://youtube.com", label: "YouTube" },
                  { Icon: Send, href: "https://t.me", label: "Telegram" },
                ].map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full border border-zerno-surface-light flex items-center justify-center text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60 transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-zerno-surface-light/60 text-sm text-zerno-text-muted/70 flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <span>{tf("rights")}</span>
          <span className="font-accent italic">
            Made with love in {tc("city")}
          </span>
        </div>
      </div>
    </footer>
  );
}
