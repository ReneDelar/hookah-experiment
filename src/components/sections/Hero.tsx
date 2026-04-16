import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-bg-primary via-bg-secondary to-bg-primary" />

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-accent/3 rounded-full blur-3xl" />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <div className="inline-block mb-6 px-4 py-1.5 border border-accent/30 rounded-full">
            <span className="text-sm text-accent font-medium">
              Кальянный кейтеринг в Москве
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-text-primary">Кальяны на ваше </span>
            <span className="text-accent">мероприятие</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-text-secondary max-w-xl leading-relaxed">
            Доставляем и обслуживаем кальяны на свадьбах, корпоративах, днях
            рождения и частных вечеринках. Премиальное оборудование и
            профессиональные кальянщики.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link href="/catalog">
              <Button size="lg">Выбрать кальян</Button>
            </Link>
            <Link href="/#about">
              <Button variant="outline" size="lg">
                Узнать больше
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-md">
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                500+
              </div>
              <div className="text-sm text-text-secondary mt-1">
                мероприятий
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                50+
              </div>
              <div className="text-sm text-text-secondary mt-1">
                кальянов
              </div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-bold text-accent">
                5
              </div>
              <div className="text-sm text-text-secondary mt-1">
                лет опыта
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
