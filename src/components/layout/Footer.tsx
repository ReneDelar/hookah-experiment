import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig, navigation } from "@/data/site-config";

export function Footer() {
  return (
    <footer id="contacts" className="bg-bg-secondary border-t border-border">
      <Container>
        <div className="py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="text-xl font-bold tracking-wider text-accent">
                HOOKAH
              </span>{" "}
              <span className="text-xl font-light tracking-wider text-text-primary">
                CATERING
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed">
              Кальянный кейтеринг для любых мероприятий. Доставка и
              профессиональное обслуживание по Москве и области.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Навигация
            </h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-secondary hover:text-accent transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Контакты
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone.replace(/[\s\(\)\-]/g, "")}`}
                  className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <MapPin className="h-4 w-4 shrink-0" />
                {siteConfig.address}
              </li>
              <li className="flex items-center gap-2 text-sm text-text-secondary">
                <Clock className="h-4 w-4 shrink-0" />
                {siteConfig.workingHours}
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary mb-4">
              Мы в соцсетях
            </h3>
            <div className="flex flex-col gap-2">
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                Telegram
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                Instagram
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-text-secondary hover:text-accent transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-6 text-center text-xs text-text-muted">
          &copy; {new Date().getFullYear()} {siteConfig.companyName}. Все права
          защищены.
        </div>
      </Container>
    </footer>
  );
}
