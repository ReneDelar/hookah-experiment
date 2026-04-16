import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function CTASection() {
  return (
    <section className="py-20 sm:py-28 bg-bg-secondary">
      <Container>
        <div className="relative rounded-3xl bg-gradient-to-r from-accent/10 via-accent/5 to-accent/10 border border-accent/20 px-8 py-16 sm:px-16 sm:py-20 text-center overflow-hidden">
          {/* Decorative */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary">
              Готовы заказать
              <span className="text-accent"> кальяны</span>?
            </h2>
            <p className="mt-4 text-lg text-text-secondary max-w-xl mx-auto">
              Выберите подходящий пакет или соберите свой заказ из каталога.
              Оплата наличными при получении.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/catalog">
                <Button size="lg">Перейти в каталог</Button>
              </Link>
              <a href="tel:+79991234567">
                <Button variant="outline" size="lg">
                  Позвонить нам
                </Button>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
