import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function EmptyCart() {
  return (
    <div className="text-center py-20">
      <div className="w-20 h-20 mx-auto rounded-full bg-bg-tertiary border border-border flex items-center justify-center mb-6">
        <ShoppingCart className="h-8 w-8 text-text-muted" />
      </div>
      <h2 className="text-2xl font-bold text-text-primary">Корзина пуста</h2>
      <p className="mt-2 text-text-secondary">
        Добавьте товары из каталога, чтобы оформить заказ
      </p>
      <div className="mt-8">
        <Link href="/catalog">
          <Button size="lg">Перейти в каталог</Button>
        </Link>
      </div>
    </div>
  );
}
