"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CartBadge } from "./CartBadge";
import { MobileMenu } from "./MobileMenu";
import { navigation, siteConfig } from "@/data/site-config";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-bg-primary/80 backdrop-blur-lg border-b border-border">
      <Container>
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl sm:text-2xl font-bold tracking-wider text-accent">
              HOOKAH
            </span>
            <span className="text-xl sm:text-2xl font-light tracking-wider text-text-primary">
              CATERING
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-text-secondary hover:text-accent transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            <a
              href={`tel:${siteConfig.phone.replace(/[\s\(\)\-]/g, "")}`}
              className="hidden sm:flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span>{siteConfig.phone}</span>
            </a>

            <CartBadge />

            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 text-text-secondary hover:text-accent transition-colors cursor-pointer"
              aria-label="Открыть меню"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
    </header>
  );
}
