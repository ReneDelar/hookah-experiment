import { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { packages } from "@/data/packages";
import { ProductDetail } from "@/components/catalog/ProductDetail";
import { CatalogItem } from "@/types";

const allItems: CatalogItem[] = [...products, ...packages];

export function generateStaticParams() {
  return allItems.map((item) => ({
    slug: item.slug,
  }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const item = allItems.find((i) => i.slug === slug);
    if (!item) return { title: "Товар не найден" };
    return {
      title: `${item.name} — Кальянный кейтеринг`,
      description: item.description,
    };
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = allItems.find((i) => i.slug === slug);

  if (!item) {
    notFound();
  }

  return <ProductDetail item={item} />;
}
