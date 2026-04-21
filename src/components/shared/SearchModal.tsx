"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Search, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import Modal from "@/components/ui/Modal";
import { menu } from "@/data/menu";
import { events } from "@/data/events";
import { workshops } from "@/data/workshops";
import { halls } from "@/data/halls";
import { pickL } from "@/data/i18n";
import type { Localized } from "@/data/i18n";

type Result = {
  id: string;
  title: Localized;
  group: string;
  href: string;
};

export default function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const tc = useTranslations("common");
  const tn = useTranslations("nav");
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    else setQuery("");
  }, [open]);

  const all: Result[] = useMemo(
    () => [
      ...menu.map((m) => ({
        id: `m-${m.id}`,
        title: m.name,
        group: tn("restaurant"),
        href: "/restaurant",
      })),
      ...events.map((e) => ({
        id: `e-${e.id}`,
        title: e.title,
        group: tn("events"),
        href: "/events",
      })),
      ...workshops.map((w) => ({
        id: `w-${w.id}`,
        title: w.title,
        group: tn("workshops"),
        href: "/workshops",
      })),
      ...halls.map((h) => ({
        id: `h-${h.id}`,
        title: h.title,
        group: tn("museum"),
        href: "/museum",
      })),
    ],
    [tn]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return all
      .filter((r) => pickL(r.title, locale).toLowerCase().includes(q))
      .slice(0, 12);
  }, [query, all, locale]);

  return (
    <Modal open={open} onClose={onClose} size="wide" closeAriaLabel={tc("close")}>
      <div className="p-6 md:p-8">
        <label className="flex items-center gap-3 border-b border-zerno-surface-light focus-within:border-zerno-gold transition-colors pb-3">
          <Search className="w-5 h-5 text-zerno-gold" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tc("search")}
            className="flex-1 bg-transparent outline-none text-zerno-text text-lg placeholder:text-zerno-text-muted/60"
          />
        </label>

        <div className="mt-6 max-h-[60vh] overflow-y-auto">
          {!query.trim() ? (
            <p className="text-sm text-zerno-text-muted">
              {locale === "en"
                ? "Type to search across menu, events, workshops and museum"
                : locale === "zh"
                ? "输入以在菜单、活动、工作坊和博物馆中搜索"
                : "Начните вводить — поиск идёт по меню, афише, мастер-классам и музею"}
            </p>
          ) : results.length === 0 ? (
            <p className="text-sm text-zerno-text-muted">
              {locale === "en"
                ? "No matches"
                : locale === "zh"
                ? "无匹配结果"
                : "Ничего не нашлось"}
            </p>
          ) : (
            <ul className="-mx-2">
              {results.map((r) => (
                <li key={r.id}>
                  <Link
                    href={r.href}
                    onClick={onClose}
                    className="group flex items-center justify-between gap-4 rounded-md px-4 py-3 hover:bg-zerno-surface-light/40 transition-colors"
                  >
                    <div>
                      <p className="text-zerno-text group-hover:text-zerno-gold transition-colors">
                        {pickL(r.title, locale)}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.25em] text-zerno-text-muted">
                        {r.group}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zerno-text-muted group-hover:text-zerno-gold transition-all group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Modal>
  );
}
