"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { CartItem as CartItemType } from "@/types";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  return (
    <div className="flex gap-4 p-4 rounded-xl bg-bg-secondary border border-border">
      <div className="w-20 h-20 shrink-0 rounded-lg bg-bg-tertiary overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-text-primary truncate">
          {item.name}
        </h3>
        <p className="text-sm text-text-muted mt-0.5">
          {formatPrice(item.price)} за шт.
        </p>

        <div className="mt-3 flex items-center justify-between">
          {/* Quantity controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 rounded-lg bg-bg-tertiary border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent/30 transition-colors cursor-pointer"
              aria-label="Уменьшить"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-sm font-medium text-text-primary">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 rounded-lg bg-bg-tertiary border border-border flex items-center justify-center text-text-secondary hover:text-text-primary hover:border-accent/30 transition-colors cursor-pointer"
              aria-label="Увеличить"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-semibold text-accent">
              {formatPrice(item.price * item.quantity)}
            </span>
            <button
              onClick={() => removeItem(item.id)}
              className="p-1.5 text-text-muted hover:text-error transition-colors cursor-pointer"
              aria-label="Удалить"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
