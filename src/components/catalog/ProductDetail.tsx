"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Check, Users, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Toast } from "@/components/ui/Toast";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { Product, CateringPackage } from "@/types";

interface ProductDetailProps {
  item: Product | CateringPackage;
}

function isPackage(item: Product | CateringPackage): item is CateringPackage {
  return item.category === "packages";
}

export function ProductDetail({ item }: ProductDetailProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = useCallback(() => {
    addItem({
      id: item.id,
      type: isPackage(item) ? "package" : "product",
      name: item.name,
      price: item.price,
      quantity: 1,
      image: item.image,
    });
    setShowToast(true);
  }, [addItem, item]);

  const pkg = isPackage(item) ? item : null;

  return (
    <section className="py-12 sm:py-20">
      <Container>
        {/* Back link */}
        <Link
          href="/catalog"
          className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Назад в каталог
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Image */}
          <div className="aspect-square rounded-2xl bg-bg-secondary border border-border overflow-hidden flex items-center justify-center">
            <div className="text-center p-8">
              <div className="text-6xl mb-4 opacity-20">
                {pkg ? "📦" : item.category === "hookahs" ? "💨" : item.category === "tobaccos" ? "🍃" : "⚙️"}
              </div>
              <p className="text-text-muted text-sm">{item.name}</p>
            </div>
          </div>

          {/* Details */}
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              {item.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>

            <h1 className="text-3xl sm:text-4xl font-bold text-text-primary">
              {item.name}
            </h1>

            <p className="mt-4 text-text-secondary leading-relaxed">
              {item.description}
            </p>

            {/* Package specifics */}
            {pkg && (
              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-6 text-sm text-text-secondary">
                  <span className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-accent" />
                    {pkg.minGuests}–{pkg.maxGuests} гостей
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-accent" />
                    {pkg.includes.find((i) => i.name.includes("Кальянщик"))
                      ?.quantity || 2}{" "}
                    ч обслуживания
                  </span>
                </div>

                {/* What's included */}
                <div className="p-5 rounded-xl bg-bg-tertiary border border-border">
                  <h3 className="font-semibold text-text-primary mb-3">
                    Что входит:
                  </h3>
                  <ul className="space-y-2">
                    {pkg.includes.map((inc) => (
                      <li
                        key={inc.name}
                        className="flex items-center gap-2 text-sm text-text-secondary"
                      >
                        <Check className="h-4 w-4 text-accent shrink-0" />
                        {inc.name} — {inc.quantity} {inc.unit}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Features */}
                <div>
                  <h3 className="font-semibold text-text-primary mb-3">
                    Особенности:
                  </h3>
                  <ul className="space-y-2">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Price & CTA */}
            <div className="mt-8 p-6 rounded-xl bg-bg-secondary border border-border">
              <div className="flex items-end gap-3 mb-1">
                <span className="text-3xl font-bold text-accent">
                  {formatPrice(item.price)}
                </span>
                {pkg && (
                  <span className="text-sm text-text-muted mb-1">
                    ≈ {formatPrice(pkg.pricePerGuest)} / гость
                  </span>
                )}
              </div>
              <p className="text-xs text-text-muted mb-4">
                Оплата наличными при получении
              </p>
              <Button onClick={handleAddToCart} size="lg" className="w-full">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Добавить в корзину
              </Button>
            </div>
          </div>
        </div>

        {showToast && (
          <Toast
            message={`${item.name} добавлен в корзину`}
            onClose={() => setShowToast(false)}
          />
        )}
      </Container>
    </section>
  );
}
