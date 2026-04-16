"use client";

import { useCartStore } from "@/store/cart-store";
import { CartItem } from "./CartItem";
import { useEffect, useState } from "react";
import { CartItem as CartItemType } from "@/types";

export function CartItemList() {
  const storeItems = useCartStore((s) => s.items);
  const [items, setItems] = useState<CartItemType[]>([]);

  useEffect(() => {
    setItems(storeItems);
    return useCartStore.subscribe((state) => {
      setItems(state.items);
    });
  }, [storeItems]);

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <CartItem key={item.id} item={item} />
      ))}
    </div>
  );
}
