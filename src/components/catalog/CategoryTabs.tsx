"use client";

import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";
import { CategorySlug } from "@/types";

interface CategoryTabsProps {
  active: CategorySlug | "all";
  onChange: (slug: CategorySlug | "all") => void;
}

export function CategoryTabs({ active, onChange }: CategoryTabsProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("all")}
        className={cn(
          "px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
          active === "all"
            ? "bg-accent text-bg-primary"
            : "bg-bg-tertiary text-text-secondary hover:text-text-primary"
        )}
      >
        Все
      </button>
      {categories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={cn(
            "px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer",
            active === cat.slug
              ? "bg-accent text-bg-primary"
              : "bg-bg-tertiary text-text-secondary hover:text-text-primary"
          )}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
