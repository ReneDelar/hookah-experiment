import { Hero } from "@/components/sections/Hero";
import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { CatalogPreview } from "@/components/sections/CatalogPreview";
import { AboutSection } from "@/components/sections/AboutSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { CTASection } from "@/components/sections/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AdvantagesSection />
      <CatalogPreview />
      <AboutSection />
      <GallerySection />
      <CTASection />
    </>
  );
}
