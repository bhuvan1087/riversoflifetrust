"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import galleryData from "@/data/gallery.json";
import { Button } from "@/components/shared/Button";

type GalleryItem = {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: string;
};

type GalleryCategory = {
  id: string;
  label: string;
};

const categories = galleryData.categories as GalleryCategory[];
const items = galleryData.items as GalleryItem[];
const itemsPerPage = galleryData.itemsPerPage || 12;

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [activePage, setActivePage] = useState(1);
  const gallerySectionRef = useRef<HTMLElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") {
      return items;
    }

    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / itemsPerPage));
  const pageStart = (activePage - 1) * itemsPerPage;
  const pageItems = filteredItems.slice(pageStart, pageStart + itemsPerPage);
  const activeItem = activeIndex === null ? null : filteredItems[activeIndex];

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) {
        return current;
      }

      return current === 0 ? filteredItems.length - 1 : current - 1;
    });
  }, [filteredItems.length]);
  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) {
        return current;
      }

      return current === filteredItems.length - 1 ? 0 : current + 1;
    });
  }, [filteredItems.length]);

  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        showPrevious();
      }

      if (event.key === "ArrowRight") {
        showNext();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrevious]);

  const goToPage = (page: number) => {
    setActivePage(Math.min(Math.max(page, 1), totalPages));
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      gallerySectionRef.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    });
  };

  return (
    <main className="gallery-page">

      <section ref={gallerySectionRef} className="section-shell gallery-shell" aria-labelledby="gallery-grid-title">
        <div className="gallery-toolbar">
          <div>
            <p className="gallery-kicker">Gallery</p>
            <h2 id="gallery-grid-title">Photos by category</h2>
          </div>

          <div className="gallery-tabs" role="tablist" aria-label="Gallery categories">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === category.id}
                className={`gallery-tab${activeCategory === category.id ? " is-active" : ""}`}
                onClick={() => {
                  setActiveCategory(category.id);
                  setActivePage(1);
                  setActiveIndex(null);
                }}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {pageItems.map((item, index) => (
            <article className="gallery-card" key={item.id}>
              <button
                type="button"
                className="gallery-card-button"
                onClick={() => setActiveIndex(pageStart + index)}
                aria-label={`Open image: ${item.caption}`}
              >
                <span className="gallery-card-media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={720}
                    height={540}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    loading="lazy"
                  />
                </span>
              </button>
            </article>
          ))}
        </div>

        {totalPages > 1 ? (
          <nav className="gallery-pagination" aria-label="Gallery pagination">
            <button type="button" onClick={() => goToPage(activePage - 1)} disabled={activePage === 1} aria-label="Show previous gallery page">
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                type="button"
                className={activePage === page ? "is-active" : ""}
                onClick={() => goToPage(page)}
                aria-current={activePage === page ? "page" : undefined}
                aria-label={`Show gallery page ${page}`}
              >
                {page}
              </button>
            ))}
            <button type="button" onClick={() => goToPage(activePage + 1)} disabled={activePage === totalPages} aria-label="Show next gallery page">
              &gt;
            </button>
          </nav>
        ) : null}
      </section>

      <section className="section-shell gallery-cta" aria-labelledby="gallery-cta-title">
        <div>
          <p className="gallery-kicker">{galleryData.cta.eyebrow}</p>
          <h2 id="gallery-cta-title">{galleryData.cta.title}</h2>
          <p>{galleryData.cta.description}</p>
        </div>
        <div className="gallery-cta-actions">
          <Button href={galleryData.cta.primaryAction.href}>{galleryData.cta.primaryAction.label}</Button>
          <Button href={galleryData.cta.secondaryAction.href} variant="secondary">
            {galleryData.cta.secondaryAction.label}
          </Button>
        </div>
      </section>

      {activeItem ? (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-caption"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div className="gallery-lightbox-panel">
            <button type="button" className="gallery-lightbox-close" onClick={closeLightbox} aria-label="Close gallery image">
              ×
            </button>

            <button type="button" className="gallery-lightbox-control gallery-lightbox-prev" onClick={showPrevious} aria-label="Show previous image">
              &lt;
            </button>

            <figure className="gallery-lightbox-figure">
              <div className="gallery-lightbox-media">
                <Image src={activeItem.image} alt={activeItem.alt} width={1400} height={950} sizes="100vw" priority />
              </div>
              <figcaption id="gallery-lightbox-caption">{activeItem.caption}</figcaption>
            </figure>

            <button type="button" className="gallery-lightbox-control gallery-lightbox-next" onClick={showNext} aria-label="Show next image">
              &gt;
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}
