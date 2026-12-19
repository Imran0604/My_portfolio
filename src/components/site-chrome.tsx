"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/content/site";
import { Icon } from "./icon";
import { ResumeMenu } from "./interactive";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, []);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.replace(/\/$/, "")));

  return (
    <header
      className={`sticky top-0 z-40 h-16 border-b backdrop-blur-md backdrop-saturate-150 transition-colors ${
        scrolled ? "border-line bg-bg/85" : "border-transparent bg-bg/60"
      }`}
    >
      <nav className="container-page flex h-full items-center justify-between gap-4" aria-label="Main">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium" aria-label={`${site.name}, home`}>
          <span className="grid size-8 place-items-center rounded-lg bg-accent font-mono text-xs font-bold text-ink" aria-hidden="true">
            RI
          </span>
          <span>{site.name}</span>
        </Link>

        <ul
          id="nav-links"
          className={`flex items-center gap-0.5 max-md:fixed max-md:inset-x-0 max-md:top-16 max-md:flex-col max-md:items-stretch max-md:border-b max-md:border-line max-md:bg-bg max-md:px-5 max-md:pb-5 max-md:pt-2 max-md:transition-all ${
            open ? "max-md:visible max-md:translate-y-0 max-md:opacity-100" : "max-md:invisible max-md:-translate-y-2 max-md:opacity-0"
          }`}
        >
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className="flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-muted transition-colors hover:text-fg aria-[current=page]:text-fg max-md:min-h-12 max-md:border-b max-md:border-line max-md:px-1 max-md:text-base"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ResumeMenu compact align="right" />
          <button
            type="button"
            className="grid size-11 cursor-pointer place-items-center rounded-md border border-line text-muted md:hidden"
            aria-controls="nav-links"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line py-8 text-sm text-subtle">
      <div className="container-page flex flex-wrap justify-between gap-3">
        <p suppressHydrationWarning>© {new Date().getFullYear()} {site.fullName}</p>
        <p className="flex gap-4">
          <Link href="/projects/" className="link-quiet">Projects</Link>
          <a href={site.github} target="_blank" rel="noopener" className="link-quiet">GitHub</a>
          <a href={site.linkedin} target="_blank" rel="noopener" className="link-quiet">LinkedIn</a>
        </p>
      </div>
    </footer>
  );
}
