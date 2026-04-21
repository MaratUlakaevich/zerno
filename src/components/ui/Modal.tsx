"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, type ReactNode } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  closeAriaLabel?: string;
  size?: "default" | "wide" | "full";
};

const sizes = {
  default: "max-w-md",
  wide: "max-w-2xl",
  full: "max-w-4xl",
};

export default function Modal({
  open,
  onClose,
  children,
  closeAriaLabel = "Close",
  size = "default",
}: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="fixed inset-0 z-[100] flex items-start lg:items-center justify-center p-5 overflow-y-auto"
          >
            <div
              className={`relative w-full ${sizes[size]} bg-zerno-surface border border-zerno-surface-light rounded-lg shadow-2xl my-10`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label={closeAriaLabel}
                className="absolute top-4 right-4 p-2 text-zerno-text-muted hover:text-zerno-gold transition-colors z-10"
              >
                <X className="w-5 h-5" />
              </button>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
