import { Metadata } from "next";
import { CatalogGrid } from "@/components/catalog/CatalogGrid";

export const metadata: Metadata = {
  title: "Каталог — Кальянный кейтеринг",
  description:
    "Кальяны, табаки, аксессуары и готовые пакеты кейтеринга для вашего мероприятия.",
};

export default function CatalogPage() {
  return <CatalogGrid />;
}
