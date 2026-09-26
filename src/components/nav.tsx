"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/data/site";
import { ThemeToggle } from "./theme-toggle";
import { Magnetic } from "./magnetic";
import { openCommandPalette } from "./command-palette";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#freelance", label: "Freelance" },
  { href: "/blog", label: "Writing" },
  { href: "/#about", label: "About" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const lastY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 12);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4 || y < 400) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || open ? "border-b border-line bg-bg/75 backdrop-blur-xl" : "border-b border-transparent"
      } ${hidden && !open ? "-translate-y-full" : "translate-y-0"}`}
    >
      <nav className="container-x flex h-16 items-center justify-between" aria-label="Primary">
        <Link href="/" className="group flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="relative overflow-hidden">
            <span className="block transition-transform duration-500 group-hover:-translate-y-full">{site.shortName}</span>
            <span className="absolute inset-0 block translate-y-full text-accent transition-transform duration-500 group-hover:translate-y-0">
              {site.shortName}
            </span>
          </span>
          <span className="-ml-2 align-super text-[0.6em] text-accent">®</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="group relative overflow-hidden text-sm text-muted transition-colors hover:text-fg">
              <span className="block transition-transform duration-300 group-hover:-translate-y-full">{l.label}</span>
              <span className="absolute inset-0 block translate-y-full text-fg transition-transform duration-300 group-hover:translate-y-0">
                {l.label}
              </span>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={openCommandPalette}
            className="hidden h-9 items-center gap-2 rounded-full border border-line px-3 text-xs text-muted transition-colors hover:border-fg/40 hover:text-fg lg:flex"
            aria-label="Open command palette"
          >
            <span>Search</span>
            <kbd>{isMac ? "⌘" : "Ctrl"} K</kbd>
          </button>
          <ThemeToggle />
          <Magnetic className="hidden sm:inline-block">
            <Link href="/#contact" className="btn btn-fill !py-2 !text-sm">
              Let&apos;s talk <span aria-hidden>↗</span>
            </Link>
          </Magnetic>
          <button
            className="grid h-9 w-9 place-items-center rounded-full border border-line md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            <span className="label !text-fg">{open ? "✕" : "☰"}</span>
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="container-x flex flex-col gap-4 pb-8 pt-2 md:hidden">
          {links.map((l, i) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-baseline gap-3 text-3xl font-semibold tracking-tight"
              onClick={() => setOpen(false)}
            >
              <span className="label">{String(i + 1).padStart(2, "0")}</span>
              {l.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-3">
            <Link href="/#contact" className="btn btn-fill w-fit" onClick={() => setOpen(false)}>
              Let&apos;s talk ↗
            </Link>
            <button className="btn btn-ghost" onClick={() => { setOpen(false); openCommandPalette(); }}>
              Search
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
