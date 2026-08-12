"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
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
        {content.navigation.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Button href={content.cta.href}>{content.cta.label}</Button>
      </nav>
    </header>
  );
}
