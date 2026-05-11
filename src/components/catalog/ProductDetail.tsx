"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Check, Users, Clock, X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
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

function ImageLightbox({
  images,
  initialIndex,
  onClose,
}: {
  images: string[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [current, setCurrent] = useState(initialIndex);

  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + images.length) % images.length),
    [images.length]
  );
  const next = useCallback(
    () => setCurrent((i) => (i + 1) % images.length),
    [images.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        onClick={onClose}
        aria-label="Закрыть"
      >
        <X className="h-6 w-6" />
      </button>

      {images.length > 1 && (
        <>
          <button
            className="absolute left-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Предыдущее"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button
            className="absolute right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Следующее"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </>
      )}

      <div
        className="max-w-4xl max-h-[90vh] w-full px-16 flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[current]}
          alt=""
          className="max-h-[90vh] max-w-full object-contain rounded-xl"
        />
      </div>

      {images.length > 1 && (
        <div className="absolute bottom-4 flex gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              className={`h-2 w-2 rounded-full transition-colors ${i === current ? "bg-accent" : "bg-white/40"}`}
              onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
              aria-label={`Изображение ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductDetail({ item }: ProductDetailProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [showToast, setShowToast] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allImages = item.images.length > 0 ? item.images : [item.image];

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
          {/* Image gallery */}
          <div className="space-y-3">
            <div
              className="relative aspect-square rounded-2xl bg-bg-secondary border border-border overflow-hidden cursor-zoom-in group"
              onClick={() => setLightboxIndex(0)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={allImages[0]}
                alt={item.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20">
                <div className="bg-black/50 rounded-full p-3">
                  <ZoomIn className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>

            {allImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {allImages.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setLightboxIndex(i)}
                    className="aspect-square rounded-lg overflow-hidden border-2 transition-colors hover:border-accent focus:outline-none focus:border-accent border-transparent"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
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

      {lightboxIndex !== null && (
        <ImageLightbox
          images={allImages}
          initialIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
