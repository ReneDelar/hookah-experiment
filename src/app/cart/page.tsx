"use client";

import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CartItemList } from "@/components/cart/CartItemList";
import { CartSummary } from "@/components/cart/CartSummary";
import { OrderForm } from "@/components/cart/OrderForm";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { useCartStore } from "@/store/cart-store";

export default function CartPage() {
  const storeItems = useCartStore((s) => s.items);
  const [items, setItems] = useState<typeof storeItems>([]);
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    setItems(storeItems);
    return useCartStore.subscribe((state) => {
      setItems(state.items);
    });
  }, [storeItems]);

  if (!hydrated) {
    return (
      <section className="py-12 sm:py-20">
        <Container>
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-48 bg-bg-secondary rounded-lg" />
            <div className="h-32 bg-bg-secondary rounded-xl" />
          </div>
        </Container>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="py-12 sm:py-20">
        <Container>
          <EmptyCart />
        </Container>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SectionHeading title="Корзина" align="left" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: items + form */}
          <div className="lg:col-span-2 space-y-8">
            <CartItemList />
            <OrderForm onDistrictChange={setSelectedDistrict} />
          </div>

          {/* Right: summary (sticky) */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <CartSummary selectedDistrict={selectedDistrict} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
