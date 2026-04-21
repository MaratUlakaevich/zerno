"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, User, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "./nav-items";
import LocaleSwitcher from "./LocaleSwitcher";
import MobileMenu from "./MobileMenu";
import SearchModal from "@/components/shared/SearchModal";

export default function Header() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const cmdK = (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k";
      if (cmdK) {
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-zerno-bg/90 backdrop-blur-md border-b border-zerno-surface-light/60"
            : "bg-gradient-to-b from-black/50 to-transparent"
        )}
      >
        <div className="container mx-auto max-w-[1400px] px-5 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link
              href="/"
              className="flex items-center gap-3 group"
              aria-label="Zerno"
            >
              <span className="w-9 h-9 rounded-full border border-zerno-gold/50 flex items-center justify-center text-zerno-gold font-display text-lg transition-all group-hover:bg-zerno-gold group-hover:text-zerno-bg">
                З
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-xl lg:text-2xl text-zerno-text group-hover:text-zerno-gold transition-colors">
                  {tc("brand")}
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-zerno-text-muted mt-1 hidden sm:block">
                  {tc("tagline")}
                </span>
              </span>
            </Link>

            <nav className="hidden lg:block">
              <ul className="flex items-center gap-7 xl:gap-9">
                {navItems
                  .filter((i) => i.key !== "home")
                  .map(({ key, href }) => {
                    const active = pathname.startsWith(href);
                    return (
                      <li key={key}>
                        <Link
                          href={href}
                          className={cn(
                            "relative text-sm tracking-wide transition-colors py-2",
                            active
                              ? "text-zerno-gold"
                              : "text-zerno-text hover:text-zerno-gold"
                          )}
                        >
                          {t(key)}
                          <span
                            className={cn(
                              "absolute left-0 -bottom-0.5 h-px bg-zerno-gold transition-all duration-300",
                              active ? "w-full" : "w-0"
                            )}
                          />
                        </Link>
                      </li>
                    );
                  })}
              </ul>
            </nav>

            <div className="flex items-center gap-4 lg:gap-5">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label={tc("search")}
                className="hidden md:inline-flex items-center justify-center w-10 h-10 rounded-full border border-zerno-surface-light text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
              <LocaleSwitcher />
              <Link
                href="/account"
                aria-label={t("account")}
                className="hidden lg:inline-flex items-center justify-center w-10 h-10 rounded-full border border-zerno-surface-light text-zerno-text-muted hover:text-zerno-gold hover:border-zerno-gold/60 transition-colors"
              >
                <User className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Menu"
                className="lg:hidden p-2 text-zerno-text hover:text-zerno-gold transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
