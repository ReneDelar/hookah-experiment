"use client";

import { useCartStore } from "@/store/cart-store";
import { formatPrice, pluralize } from "@/lib/utils";
import { useEffect, useState } from "react";
import { districts } from "@/data/districts";

interface CartSummaryProps {
  selectedDistrict: string;
}

export function CartSummary({ selectedDistrict }: CartSummaryProps) {
  const getTotalPrice = useCartStore((s) => s.getTotalPrice);
  const getTotalItems = useCartStore((s) => s.getTotalItems);
  const [totalPrice, setTotalPrice] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  useEffect(() => {
    setTotalPrice(getTotalPrice());
    setTotalItems(getTotalItems());
    return useCartStore.subscribe(() => {
      setTotalPrice(useCartStore.getState().getTotalPrice());
      setTotalItems(useCartStore.getState().getTotalItems());
    });
  }, [getTotalPrice, getTotalItems]);

  const district = districts.find((d) => d.id === selectedDistrict);
  const deliveryFee = district?.deliveryFee || 0;
  const grandTotal = totalPrice + deliveryFee;

  return (
    <div className="p-6 rounded-xl bg-bg-secondary border border-border">
      <h3 className="text-lg font-semibold text-text-primary mb-4">
        Ваш заказ
      </h3>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between text-text-secondary">
          <span>
            {totalItems}{" "}
            {pluralize(totalItems, "товар", "товара", "товаров")}
          </span>
          <span>{formatPrice(totalPrice)}</span>
        </div>
        <div className="flex justify-between text-text-secondary">
          <span>Доставка</span>
          <span>
            {deliveryFee === 0 ? "Бесплатно" : formatPrice(deliveryFee)}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-border flex justify-between items-center">
        <span className="text-lg font-semibold text-text-primary">Итого</span>
        <span className="text-2xl font-bold text-accent">
          {formatPrice(grandTotal)}
        </span>
      </div>

      <p className="mt-3 text-xs text-text-muted">
        Оплата наличными при получении
      </p>
    </div>
  );
}
