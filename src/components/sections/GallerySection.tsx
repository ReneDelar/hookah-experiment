"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { galleryImages } from "@/data/gallery";

export function GallerySection() {
  return (
    <section id="gallery" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Галерея"
          subtitle="Фотографии с наших мероприятий"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`group relative overflow-hidden rounded-2xl border border-border bg-bg-secondary ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <div
                className={`${
                  index === 0 ? "aspect-square" : "aspect-[4/3]"
                } flex items-center justify-center bg-bg-tertiary`}
              >
                <div className="text-center p-4">
                  <div className="text-4xl mb-2 opacity-20">📸</div>
                  <p className="text-xs text-text-muted">{image.alt}</p>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4">
                  {image.eventType && (
                    <span className="inline-block px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full">
                      {image.eventType}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
