"use client";

import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { useEffect, useState } from "react";

export function CartBadge() {
  const getTotalItems = useCartStore((s) => s.getTotalItems);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(getTotalItems());
    return useCartStore.subscribe(() => {
      setCount(useCartStore.getState().getTotalItems());
    });
  }, [getTotalItems]);

  return (
    <Link
      href="/cart"
      className="relative p-2 text-text-secondary hover:text-accent transition-colors"
      aria-label="Корзина"
    >
      <ShoppingCart className="h-6 w-6" />
      {count > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-accent text-[11px] font-bold text-bg-primary">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
