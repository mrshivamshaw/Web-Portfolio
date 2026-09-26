"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import type Lenis from "lenis";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

type Item = { id: string; group: string; label: string; hint?: string; keywords?: string; run: () => void };

export const openCommandPalette = () => window.dispatchEvent(new Event("open-command-palette"));

const lenis = () => (window as unknown as { __lenis?: Lenis }).__lenis;

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const close = useCallback(() => setOpen(false), []);

  const go = useCallback(
    (href: string) => {
      close();
      if (href.startsWith("/#") && window.location.pathname === "/") {
        const id = href.slice(1);
        const l = lenis();
        if (l) l.scrollTo(id, { offset: -72 });
        else document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      } else router.push(href);
    },
    [close, router]
  );

  const external = useCallback(
    (url: string) => {
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [close]
  );

  const items: Item[] = useMemo(
    () => [
      { id: "work", group: "Navigate", label: "Selected work", hint: "01", run: () => go("/#work") },
      { id: "exp", group: "Navigate", label: "Experience", hint: "02", run: () => go("/#experience") },
      { id: "free", group: "Navigate", label: "Freelance & testimonials", hint: "03", run: () => go("/#freelance") },
      { id: "blog", group: "Navigate", label: "Writing", hint: "/blog", run: () => go("/blog") },
      { id: "about", group: "Navigate", label: "About", hint: "05", run: () => go("/#about") },
      { id: "live", group: "Navigate", label: "Live stats", hint: "06", run: () => go("/#stats") },
      { id: "contact", group: "Navigate", label: "Contact", hint: "07", run: () => go("/#contact") },
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: "Case studies",
        label: p.title,
        hint: p.category.split(" · ")[0],
        keywords: p.stack.join(" "),
        run: () => go(`/work/${p.slug}`),
      })),
      {
        id: "copy",
        group: "Actions",
        label: "Copy email address",
        hint: site.email,
        run: () => {
          navigator.clipboard?.writeText(site.email);
          close();
          setToast("Email copied to clipboard");
        },
      },
      {
        id: "theme",
        group: "Actions",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`,
        run: () => {
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
          close();
        },
      },
      { id: "resume", group: "Actions", label: "Open resume", hint: "PDF", run: () => external(site.resume) },
      { id: "gh", group: "Socials", label: "GitHub", hint: `@${site.handles.github}`, run: () => external(site.socials.github) },
      { id: "li", group: "Socials", label: "LinkedIn", run: () => external(site.socials.linkedin) },
      { id: "x", group: "Socials", label: "X / Twitter", hint: site.handles.twitter, run: () => external(site.socials.twitter) },
    ],
    [go, external, close, resolvedTheme, setTheme]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.group} ${i.hint ?? ""} ${i.keywords ?? ""}`.toLowerCase().includes(q));
  }, [items, query]);

  // keyboard shortcut + external open event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  // lock scroll + focus management
  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      lenis()?.stop();
      document.body.style.overflow = "hidden";
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      lenis()?.start();
      document.body.style.overflow = "";
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  let lastGroup = "";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-[14vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onMouseDown={(e) => e.target === e.currentTarget && close()}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl shadow-black/40"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-3 border-b border-line px-5">
                <span className="text-muted" aria-hidden>⌕</span>
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search…"
                  className="h-14 flex-1 bg-transparent text-base outline-none placeholder:text-muted"
                  role="combobox"
                  aria-expanded="true"
                  aria-controls="cmdk-list"
                  aria-activedescendant={filtered[active] ? `cmdk-${filtered[active].id}` : undefined}
                />
                <kbd>ESC</kbd>
              </div>
              <ul id="cmdk-list" ref={listRef} role="listbox" data-lenis-prevent className="max-h-[52vh] overflow-y-auto p-2">
                {filtered.length === 0 && <li className="px-3 py-8 text-center text-muted">No results for “{query}”</li>}
                {filtered.map((item, i) => {
                  const header = item.group !== lastGroup ? item.group : null;
                  lastGroup = item.group;
                  return (
                    <li key={item.id} role="presentation">
                      {header && <div className="label px-3 pb-1 pt-3">{header}</div>}
                      <button
                        id={`cmdk-${item.id}`}
                        role="option"
                        aria-selected={i === active}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={item.run}
                        className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left transition-colors ${
                          i === active ? "bg-fg/[0.07] text-fg" : "text-fg/80"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className={`h-1.5 w-1.5 rounded-full transition-colors ${i === active ? "bg-accent" : "bg-line"}`} />
                          {item.label}
                        </span>
                        {item.hint && <span className="label truncate">{item.hint}</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <div className="label flex items-center justify-between border-t border-line px-5 py-3">
                <span className="flex items-center gap-2">
                  <kbd>↑</kbd><kbd>↓</kbd> navigate <kbd>↵</kbd> select
                </span>
                <span>{site.shortName}®</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="fixed bottom-6 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg shadow-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
