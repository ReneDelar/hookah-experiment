"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { Product, CateringPackage } from "@/types";
import { useState, useCallback } from "react";
import { Toast } from "@/components/ui/Toast";

interface ProductCardProps {
  item: Product | CateringPackage;
}

export function ProductCard({ item }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const [showToast, setShowToast] = useState(false);

  const isPackage = item.category === "packages";

  const handleAddToCart = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      addItem({
        id: item.id,
        type: isPackage ? "package" : "product",
        name: item.name,
        price: item.price,
        quantity: 1,
        image: item.image,
      });
      setShowToast(true);
    },
    [addItem, item, isPackage]
  );

  return (
    <>
      <Link
        href={`/catalog/${item.slug}`}
        className="group block rounded-2xl border border-border bg-bg-secondary overflow-hidden hover:border-accent/30 transition-all duration-300"
      >
        {/* Image placeholder */}
        <div className="relative aspect-[4/3] bg-bg-tertiary flex items-center justify-center overflow-hidden">
          <div className="text-center p-4">
            <div className="text-4xl mb-2 opacity-20">
              {isPackage ? "📦" : item.category === "hookahs" ? "💨" : item.category === "tobaccos" ? "🍃" : "⚙️"}
            </div>
            <p className="text-xs text-text-muted">{item.name}</p>
          </div>

          {/* Tags */}
          {item.tags.length > 0 && (
            <div className="absolute top-3 left-3 flex gap-1.5">
              {item.tags.slice(0, 2).map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-semibold text-text-primary group-hover:text-accent transition-colors">
            {item.name}
          </h3>
          <p className="mt-1.5 text-sm text-text-secondary line-clamp-2">
            {item.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-xl font-bold text-accent">
              {formatPrice(item.price)}
            </span>
            <Button
              size="sm"
              onClick={handleAddToCart}
              aria-label="Добавить в корзину"
            >
              <ShoppingCart className="h-4 w-4 mr-1.5" />
              В корзину
            </Button>
          </div>
        </div>
      </Link>

      {showToast && (
        <Toast
          message={`${item.name} добавлен в корзину`}
          onClose={() => setShowToast(false)}
        />
      )}
    </>
  );
}
