"use client";

import { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CategoryTabs } from "./CategoryTabs";
import { ProductCard } from "./ProductCard";
import { products } from "@/data/products";
import { packages } from "@/data/packages";
import { CategorySlug, CatalogItem } from "@/types";

export function CatalogGrid() {
  const [activeCategory, setActiveCategory] = useState<CategorySlug | "all">(
    "all"
  );

  const allItems: CatalogItem[] = useMemo(
    () => [...packages, ...products],
    []
  );

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [activeCategory, allItems]);

  return (
    <section className="py-12 sm:py-20">
      <Container>
        <SectionHeading
          title="Каталог"
          subtitle="Выберите кальяны, табаки или готовые пакеты для вашего мероприятия"
        />

        <div className="mb-8">
          <CategoryTabs active={activeCategory} onChange={setActiveCategory} />
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-muted text-lg">
              В данной категории пока нет товаров
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
