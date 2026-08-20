"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "./Button";

type HeaderContent = {
  brand: string;
  brandMark: string;
  logo?: { src: string; alt: string };
  tagline: string;
  homeHref: string;
  ariaLabel: string;
  navigation: readonly { label: string; href: string }[];
  cta: { label: string; href: string };
};

type HeaderProps = {
  content: HeaderContent;
};

export function Header({ content }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isCurrentPath = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const isDonateActive = isCurrentPath(content.cta.href);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="site-header">
      <Link className="brand" href={content.homeHref} aria-label={content.ariaLabel}>
        <span className={content.logo ? "brand-mark brand-logo" : "brand-mark"} aria-hidden={!content.logo}>
          {content.logo ? (
            <Image src={content.logo.src} alt={content.logo.alt} width={44} height={44} priority />
          ) : (
            content.brandMark
          )}
        </span>
        <span>
          <strong>{content.brand}</strong>
          <small>{content.tagline}</small>
        </span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="primary-navigation" className={isOpen ? "nav nav-open" : "nav"} aria-label="Primary navigation">
        {content.navigation.map((item) => {
          const isActive = isCurrentPath(item.href);

          return (
            <Link
              key={item.href}
              className={isActive ? "nav-link nav-link-active" : "nav-link"}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
        <Button href={content.cta.href} className={isDonateActive ? "button-active" : ""} ariaCurrent={isDonateActive ? "page" : undefined}>
          {content.cta.label}
        </Button>
      </nav>
    </header>
  );
}
