"use client";

import { Phone, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { navigation, siteConfig } from "@/data/site-config";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  const phoneTel = siteConfig.phone.replace(/[\s()\-]/g, "");

  return createPortal(
    <div
      className={`fixed inset-0 z-[100] lg:hidden ${isOpen ? "" : "pointer-events-none"}`}
      aria-hidden={!isOpen}
      role="dialog"
      aria-modal="true"
      aria-label="Меню навигации"
    >
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      <aside
        className={`absolute top-0 right-0 flex h-[100dvh] w-[min(20rem,85vw)] flex-col bg-bg-secondary border-l border-border shadow-2xl transform transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 h-16 border-b border-border shrink-0">
          <span className="text-lg font-bold tracking-wide text-accent">
            Меню
          </span>
          <button
            type="button"
            onClick={onClose}
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors cursor-pointer"
            aria-label="Закрыть меню"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="block rounded-lg px-4 py-3 text-base font-medium text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-border p-4 space-y-3 shrink-0">
          <a
            href={`tel:${phoneTel}`}
            className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-text-secondary hover:text-text-primary hover:bg-bg-tertiary transition-colors"
          >
            <Phone className="h-4 w-4 text-accent" />
            <span className="font-medium">{siteConfig.phone}</span>
          </a>
          <Link
            href="/cart"
            onClick={onClose}
            className="block w-full rounded-lg bg-accent px-5 py-3 text-center font-semibold text-bg-primary hover:bg-accent-hover transition-colors"
          >
            Корзина
          </Link>
        </div>
      </aside>
    </div>,
    document.body
  );
}
