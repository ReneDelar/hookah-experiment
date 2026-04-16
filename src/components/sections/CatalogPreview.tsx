"use client";

import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { packages } from "@/data/packages";
import { ArrowRight, Users, Clock, Check } from "lucide-react";

export function CatalogPreview() {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Пакеты кейтеринга"
          subtitle="Готовые решения для вашего мероприятия — всё включено"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {packages.map((pkg, index) => (
            <div
              key={pkg.id}
              className={`relative rounded-2xl border p-6 sm:p-8 transition-all duration-300 hover:border-accent/40 ${
                index === 1
                  ? "bg-gradient-to-b from-accent/10 to-bg-secondary border-accent/30 scale-[1.02]"
                  : "bg-bg-secondary border-border"
              }`}
            >
              {index === 1 && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge>Популярный</Badge>
                </div>
              )}

              <h3 className="text-2xl font-bold text-text-primary">
                {pkg.name}
              </h3>
              <p className="mt-2 text-sm text-text-secondary">
                {pkg.description}
              </p>

              <div className="mt-6">
                <span className="text-3xl font-bold text-accent">
                  {formatPrice(pkg.price)}
                </span>
              </div>

              <div className="mt-2 flex items-center gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4" />
                  {pkg.minGuests}–{pkg.maxGuests} гостей
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {pkg.includes.find((i) => i.name.includes("Кальянщик"))
                    ?.quantity || 2}{" "}
                  ч
                </span>
              </div>

              <ul className="mt-6 space-y-2">
                {pkg.features.slice(0, 4).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-text-secondary"
                  >
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <Link href={`/catalog/${pkg.slug}`}>
                  <Button
                    variant={index === 1 ? "primary" : "outline"}
                    className="w-full"
                  >
                    Подробнее
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/catalog">
            <Button variant="ghost" size="lg">
              Весь каталог
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
