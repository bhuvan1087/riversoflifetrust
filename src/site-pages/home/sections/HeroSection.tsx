"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/shared/Button";

type HeroSectionProps = {
  content: {
    eyebrow: string;
    title: string;
    description: string;
    image: { src: string; alt: string };
    slides?: readonly { src: string; alt: string }[];
    actions: readonly { label: string; href: string; variant: string }[];
  };
};

export function HeroSection({ content }: HeroSectionProps) {
  const slides = useMemo(() => {
    const configuredSlides = content.slides?.filter((slide) => slide.src) ?? [];
    return configuredSlides.length > 0 ? configuredSlides : [content.image];
  }, [content.image, content.slides]);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero">
      <div className="hero-carousel" aria-hidden="true">
        {slides.map((slide, index) => (
          <Image
            key={slide.src}
            className={index === activeSlide ? "hero-slide hero-slide-active" : "hero-slide"}
            src={slide.src}
            alt=""
            fill
            priority={index === 0}
            sizes="100vw"
          />
        ))}
      </div>
      <div className="hero-overlay" aria-hidden="true" />
      <div className="hero-frame section-shell">
        <div className="hero-copy">
          <p className="eyebrow">{content.eyebrow}</p>
          <h1>{content.title}</h1>
          <p>{content.description}</p>
          <div className="hero-actions">
            {content.actions.map((action) => (
              <Button key={action.label} href={action.href} variant={action.variant === "secondary" ? "secondary" : "primary"}>
                {action.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="hero-panel" aria-label="Trust focus">
          <span>Registered Trust</span>
          <strong>SOUL</strong>
          <small>Service of Unconditional Love</small>
        </div>
        {slides.length > 1 ? (
          <div className="hero-dots" aria-label="Hero images">
            {slides.map((slide, index) => (
              <button
                aria-label={`Show hero image ${index + 1}: ${slide.alt}`}
                aria-current={index === activeSlide}
                className={index === activeSlide ? "hero-dot hero-dot-active" : "hero-dot"}
                key={slide.src}
                type="button"
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
