"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Check, Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const short: Record<string, string> = { ru: "RU", en: "EN", zh: "中文" };

export default function LocaleSwitcher({
  compact = false,
}: {
  compact?: boolean;
}) {
  const t = useTranslations("locales");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  function switchTo(next: (typeof routing.locales)[number]) {
    router.replace(pathname, { locale: next });
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex items-center gap-2 text-sm tracking-wider uppercase transition-colors",
          "text-zerno-text-muted hover:text-zerno-gold",
          compact && "text-xs"
        )}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Globe className="w-4 h-4" />
        <span>{short[locale]}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-3 w-44 rounded-lg border border-zerno-surface-light bg-zerno-surface/95 backdrop-blur-md shadow-lg shadow-black/40 overflow-hidden z-50"
        >
          {routing.locales.map((code) => (
            <button
              key={code}
              role="menuitem"
              onClick={() => switchTo(code)}
              className={cn(
                "w-full flex items-center justify-between px-4 py-3 text-sm text-left transition-colors",
                "hover:bg-zerno-surface-light",
                code === locale && "text-zerno-gold"
              )}
            >
              <span>{t(code)}</span>
              {code === locale && <Check className="w-4 h-4" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
