import { Truck, Shield, Clock, Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const advantages = [
  {
    icon: Truck,
    title: "Доставка и установка",
    description:
      "Привозим, устанавливаем и забираем оборудование. Вам не нужно ни о чём беспокоиться.",
  },
  {
    icon: Star,
    title: "Премиум оборудование",
    description:
      "Только лучшие кальяны и табаки от ведущих мировых производителей.",
  },
  {
    icon: Clock,
    title: "Профессиональное обслуживание",
    description:
      "Опытные кальянщики следят за процессом на протяжении всего мероприятия.",
  },
  {
    icon: Shield,
    title: "Гарантия качества",
    description:
      "Индивидуальные мундштуки для каждого гостя и полная гигиеническая безопасность.",
  },
];

export function AdvantagesSection() {
  return (
    <section className="py-20 sm:py-28 bg-bg-secondary">
      <Container>
        <SectionHeading
          title="Почему выбирают нас"
          subtitle="Мы делаем всё, чтобы ваше мероприятие было идеальным"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {advantages.map((item) => (
            <div
              key={item.title}
              className="group p-6 rounded-2xl bg-bg-primary border border-border hover:border-accent/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <item.icon className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
