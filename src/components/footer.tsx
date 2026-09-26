"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/data/site";
import { LocalTime } from "@/components/local-time";
import { scrollToTarget } from "@/components/smooth-scroll";
import { Magnetic } from "@/components/magnetic";

const links = [
  { label: "LinkedIn", href: site.socials.linkedin },
  { label: "GitHub", href: site.socials.github },
  { label: "X / Twitter", href: site.socials.twitter },
  { label: "Resume", href: site.resume },
];

export function Footer() {
  const reduce = useReducedMotion();
  return (
    <footer className="overflow-hidden">
      <div className="container-x">
        <div className="grid items-start gap-8 border-t border-line py-12 md:grid-cols-[1.3fr_1fr_auto] md:gap-12">
          <div>
            <span className="label">Say hello</span>
            <a href={`mailto:${site.email}`} className="link-underline mt-3 block w-fit text-xl font-medium md:text-2xl">
              {site.email}
            </a>
          </div>
          <div>
            <span className="label">Elsewhere</span>
            <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 md:mt-4">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="link-underline text-sm">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/rss.xml" className="link-underline text-sm">RSS</Link>
              </li>
            </ul>
          </div>
          <div className="md:text-right">
            <span className="label">Local time</span>
            <div className="mt-3 font-mono text-sm md:mt-4">
              <LocalTime /> IST · Gurugram
            </div>
          </div>
        </div>
      </div>

      <div className="relative select-none pb-[1.5vw]" aria-hidden>
        <motion.div
          initial={reduce ? false : { y: "35%", opacity: 0 }}
          whileInView={{ y: "0%", opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="whitespace-nowrap bg-gradient-to-b from-fg to-fg/0 bg-clip-text text-center text-[13.5vw] font-bold leading-[0.8] tracking-[-0.06em] text-transparent"
        >
          SHIVAM SHAW
        </motion.div>
      </div>

      <div className="container-x">
        <div className="label flex flex-col gap-3 border-t border-line py-6 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span className="hidden md:inline">Designed & built by me · Next.js · Press Ctrl/⌘ + K</span>
          <Magnetic>
            <button
              onClick={() => scrollToTarget(0)}
              className="group flex items-center gap-2 uppercase tracking-[0.08em] transition-colors hover:text-fg"
            >
              Back to top
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden>
                ↑
              </span>
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
