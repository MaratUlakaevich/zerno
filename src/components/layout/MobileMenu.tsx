"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "./nav-items";
import { X } from "lucide-react";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import LocaleSwitcher from "./LocaleSwitcher";

type Props = { open: boolean; onClose: () => void };

export default function MobileMenu({ open, onClose }: Props) {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.aside
            className="fixed top-0 right-0 bottom-0 w-[85%] max-w-sm z-[80] bg-zerno-surface border-l border-zerno-surface-light lg:hidden flex flex-col"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
          >
            <div className="flex items-center justify-between p-6 border-b border-zerno-surface-light">
              <span className="font-display text-2xl text-zerno-gold">
                {tc("brand")}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label={tc("close")}
                className="p-2 text-zerno-text-muted hover:text-zerno-gold transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto">
              <ul className="py-4">
                {navItems.map(({ key, href }) => {
                  const active =
                    href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(href);
                  return (
                    <li key={key}>
                      <Link
                        href={href}
                        onClick={onClose}
                        className={cn(
                          "block px-6 py-4 font-display text-2xl transition-colors border-l-2",
                          active
                            ? "text-zerno-gold border-zerno-gold bg-zerno-surface-light/30"
                            : "text-zerno-text border-transparent hover:text-zerno-gold hover:border-zerno-gold/40"
                        )}
                      >
                        {t(key)}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="p-6 border-t border-zerno-surface-light flex items-center justify-between">
              <LocaleSwitcher />
              <Link
                href="/account"
                onClick={onClose}
                className="text-sm tracking-wider uppercase text-zerno-text-muted hover:text-zerno-gold"
              >
                {t("account")}
              </Link>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
