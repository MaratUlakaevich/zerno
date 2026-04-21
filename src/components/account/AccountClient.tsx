"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Check, User, Ticket, Calendar, Sparkles } from "lucide-react";
import Container from "@/components/ui/Container";
import { cn, formatPriceRub } from "@/lib/utils";

type Tab = "bookings" | "tickets" | "bonuses" | "profile";

export default function AccountClient() {
  const t = useTranslations("account");
  const tc = useTranslations("common");
  const [authed, setAuthed] = useState(false);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [codeSent, setCodeSent] = useState(false);
  const [tab, setTab] = useState<Tab>("bookings");

  function sendCode(e: React.FormEvent) {
    e.preventDefault();
    if (!phone) return;
    setTimeout(() => setCodeSent(true), 300);
  }

  function verify(e: React.FormEvent) {
    e.preventDefault();
    if (code.length < 4) return;
    setTimeout(() => setAuthed(true), 300);
  }

  if (!authed) {
    return (
      <section className="py-24 md:py-36 pt-32 md:pt-40 min-h-[80svh] flex items-center">
        <Container size="narrow">
          <div className="max-w-md mx-auto text-center">
            <span className="inline-flex w-16 h-16 rounded-full border border-zerno-gold/40 items-center justify-center text-zerno-gold">
              <User className="w-7 h-7" />
            </span>
            <h1 className="mt-6 font-display text-5xl text-zerno-text">
              {t("hero.title")}
            </h1>
            <p className="mt-4 text-zerno-text-muted">{t("hero.lead")}</p>
          </div>

          <form
            onSubmit={codeSent ? verify : sendCode}
            className="mt-12 max-w-md mx-auto space-y-6"
          >
            <label className="block">
              <span className="block text-xs tracking-[0.3em] uppercase text-zerno-text-muted mb-2">
                {tc("phone")}
              </span>
              <input
                type="tel"
                required
                disabled={codeSent}
                placeholder="+7 (___) ___-__-__"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50 text-center text-lg disabled:opacity-60"
              />
            </label>

            <AnimatePresence>
              {codeSent && (
                <motion.label
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="block overflow-hidden"
                >
                  <span className="block text-xs tracking-[0.3em] uppercase text-zerno-text-muted mb-2">
                    SMS · 1234
                  </span>
                  <input
                    required
                    inputMode="numeric"
                    maxLength={4}
                    value={code}
                    onChange={(e) =>
                      setCode(e.target.value.replace(/\D/g, ""))
                    }
                    className="w-full bg-transparent border-b border-zerno-gold outline-none py-3 text-zerno-gold text-center tracking-[0.6em] text-2xl"
                  />
                </motion.label>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full rounded-full bg-zerno-gold text-zerno-bg py-4 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors"
            >
              {codeSent ? t("login") : t("sendCode")}
            </button>
          </form>
        </Container>
      </section>
    );
  }

  const tabs: { id: Tab; Icon: typeof User }[] = [
    { id: "bookings", Icon: Calendar },
    { id: "tickets", Icon: Ticket },
    { id: "bonuses", Icon: Sparkles },
    { id: "profile", Icon: User },
  ];

  return (
    <section className="pt-32 md:pt-40 pb-24">
      <Container>
        <div className="flex items-baseline justify-between gap-6 border-b border-zerno-surface-light pb-8">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-zerno-gold">
              {t("hero.title")}
            </p>
            <h1 className="mt-3 font-display text-4xl md:text-5xl text-zerno-text">
              {phone || "+7 (999) 000-00-00"}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => {
              setAuthed(false);
              setCodeSent(false);
              setCode("");
            }}
            className="text-sm tracking-wider uppercase text-zerno-text-muted hover:text-zerno-gold transition-colors"
          >
            Выйти
          </button>
        </div>

        <div className="mt-8 grid lg:grid-cols-12 gap-10">
          <nav className="lg:col-span-3">
            <ul className="flex lg:flex-col gap-2">
              {tabs.map(({ id, Icon }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => setTab(id)}
                    className={cn(
                      "w-full flex items-center gap-3 rounded-lg px-4 py-3 text-left transition-all",
                      tab === id
                        ? "bg-zerno-surface border-zerno-gold/40 text-zerno-gold"
                        : "text-zerno-text-muted hover:text-zerno-gold hover:bg-zerno-surface/50"
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-sm tracking-wider uppercase">
                      {t(`tabs.${id}`)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-9">
            {tab === "bookings" && <BookingsList />}
            {tab === "tickets" && <TicketsList />}
            {tab === "bonuses" && <BonusesCard />}
            {tab === "profile" && <ProfileForm />}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Card({
  title,
  subtitle,
  right,
}: {
  title: string;
  subtitle: string;
  right: string;
}) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-lg border border-zerno-surface-light p-5 hover:border-zerno-gold/40 transition-colors">
      <div>
        <p className="font-display text-xl text-zerno-text">{title}</p>
        <p className="mt-1 text-sm text-zerno-text-muted">{subtitle}</p>
      </div>
      <p className="font-display text-lg text-zerno-gold shrink-0">{right}</p>
    </li>
  );
}

function BookingsList() {
  return (
    <ul className="space-y-3">
      <Card
        title="Стол на 4 гостей"
        subtitle="Ресторан · 5 мая, 19:30"
        right="подтверждено"
      />
      <Card
        title="Мастер-класс «Хлеб на закваске»"
        subtitle="26 апреля, 11:00"
        right="2 500 ₽"
      />
      <Card
        title="Билеты в музей"
        subtitle="Взрослый × 2 · 12 мая"
        right="1 200 ₽"
      />
    </ul>
  );
}

function TicketsList() {
  return (
    <ul className="space-y-3">
      <Card
        title="Ужин с шефом: пять злаков"
        subtitle="2 мая, 19:00 · Ресторан"
        right={formatPriceRub(4500)}
      />
      <Card
        title="Камерный оркестр «Канон»"
        subtitle="9 мая, 20:00 · Зал"
        right={formatPriceRub(1800)}
      />
    </ul>
  );
}

function BonusesCard() {
  const t = useTranslations("account");
  return (
    <div className="rounded-lg border border-zerno-gold/30 bg-zerno-gold/5 p-8">
      <p className="text-xs tracking-[0.3em] uppercase text-zerno-gold">
        Zerno · Points
      </p>
      <p className="mt-4 font-display text-7xl text-gold-gradient">2 460</p>
      <p className="mt-4 text-sm text-zerno-text-muted max-w-md">
        {t("bonusHint")}
      </p>
    </div>
  );
}

function ProfileForm() {
  const [name, setName] = useState("Мария");
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        setTimeout(() => {
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }, 300);
      }}
    >
      <label className="block">
        <span className="block text-xs tracking-[0.3em] uppercase text-zerno-text-muted mb-2">
          Имя
        </span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text"
        />
      </label>
      <label className="block">
        <span className="block text-xs tracking-[0.3em] uppercase text-zerno-text-muted mb-2">
          E-mail
        </span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full bg-transparent border-b border-zerno-surface-light focus:border-zerno-gold outline-none py-3 text-zerno-text placeholder:text-zerno-text-muted/50"
        />
      </label>
      <button
        type="submit"
        className="inline-flex items-center gap-3 rounded-full bg-zerno-gold text-zerno-bg px-6 py-3 font-medium tracking-wide hover:bg-zerno-gold-light transition-colors"
      >
        Сохранить
      </button>
      {saved && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-zerno-gold"
        >
          <Check className="w-4 h-4" />
          Сохранено
        </motion.p>
      )}
    </form>
  );
}
