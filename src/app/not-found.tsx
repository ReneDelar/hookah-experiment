import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-32">
      <Container>
        <div className="text-center">
          <h1 className="text-7xl font-bold text-accent">404</h1>
          <h2 className="mt-4 text-2xl font-bold text-text-primary">
            Страница не найдена
          </h2>
          <p className="mt-2 text-text-secondary">
            Такой страницы не существует или она была удалена
          </p>
          <div className="mt-8">
            <Link href="/">
              <Button size="lg">На главную</Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
