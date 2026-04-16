import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-bg-secondary">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading
              title="О нас"
              subtitle="Более 5 лет создаём атмосферу на ваших мероприятиях"
              align="left"
            />

            <div className="space-y-4 text-text-secondary leading-relaxed">
              <p>
                Мы — команда профессионалов, которая превращает любое мероприятие
                в незабываемое событие. Наш кальянный кейтеринг — это не просто
                доставка оборудования, а полный спектр услуг по организации
                лаунж-зоны.
              </p>
              <p>
                За 5 лет работы мы обслужили более 500 мероприятий: от камерных
                домашних вечеринок до масштабных корпоративов и свадеб. Наш парк
                насчитывает более 50 кальянов премиум-класса от ведущих мировых
                брендов.
              </p>
              <p>
                Каждый наш кальянщик проходит строгий отбор и регулярное
                обучение. Мы гарантируем качество обслуживания и индивидуальный
                подход к каждому клиенту.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="p-4 rounded-xl bg-bg-primary border border-border">
                <div className="text-2xl font-bold text-accent">100%</div>
                <div className="text-sm text-text-secondary mt-1">
                  довольных клиентов
                </div>
              </div>
              <div className="p-4 rounded-xl bg-bg-primary border border-border">
                <div className="text-2xl font-bold text-accent">24/7</div>
                <div className="text-sm text-text-secondary mt-1">
                  приём заявок
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-2xl bg-bg-tertiary border border-border overflow-hidden flex items-center justify-center">
              <div className="text-center p-8">
                <div className="text-6xl mb-4 opacity-30">🌿</div>
                <p className="text-text-muted text-sm">
                  Фото команды
                </p>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-2 border-accent/20 rounded-2xl -z-10" />
          </div>
        </div>
      </Container>
    </section>
  );
}
