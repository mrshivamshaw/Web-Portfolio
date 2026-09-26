"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";
import { SplitReveal } from "@/components/split-reveal";
import { LocalTime } from "@/components/local-time";
import { Magnetic } from "@/components/magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0.2]);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--hx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--hy", `${e.clientY - r.top}px`);
  };

  const fade = (d: number) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: d, ease },
  });

  return (
    <section
      ref={ref}
      onPointerMove={onMove}
      className="relative overflow-hidden pb-14 pt-32 md:pb-20 md:pt-40"
      aria-labelledby="hero-title"
    >
      {/* faint grid + cursor spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60 [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,#000_20%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(520px_circle_at_var(--hx,70%)_var(--hy,20%),color-mix(in_srgb,var(--accent)_13%,transparent),transparent_65%)]"
      />

      <motion.div style={{ y, opacity }} className="container-x">
        <motion.div {...fade(0)} className="label mb-10 flex flex-wrap items-center justify-between gap-4">
          <span className="flex items-center gap-3">
            <span className="pulse" /> Available for work · IT Engineer @ Keysight
          </span>
          <span className="hidden sm:inline">
            Gurugram, IN — <LocalTime /> IST
          </span>
        </motion.div>

        <SplitReveal
          id="hero-title"
          delay={0.1}
          className="display max-w-6xl text-[clamp(2.6rem,6.4vw,5.6rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
          tokens={[
            { text: "I build full-stack apps with AI stitched in where it" },
            {
              text: "actually",
              em: true,
              className: "relative text-accent",
              maskClassName: "!pb-[0.28em] !-mb-[0.28em]",
              after: (
                <svg aria-hidden viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-[0.2em] left-0 h-[0.2em] w-full">
                  <motion.path
                    d="M2 14 C 60 2, 120 20, 180 8 S 270 4, 298 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: 1.1, ease }}
                  />
                </svg>
              ),
            },
            { text: "matters." },
          ]}
        />

        <div className="mt-12 grid gap-10 md:grid-cols-[1.5fr_1fr_auto] md:items-end">
          <motion.p {...fade(0.7)} className="max-w-xl text-lg leading-relaxed text-muted">
            I&apos;m <strong className="font-medium text-fg">{site.name}</strong> — I ship RAG pipelines, voice-to-database tools
            and a prompt-to-deployed-app platform. Core stack: React/Next.js, Node.js, Python and Django, with LangChain and LLMs
            for the AI side.
          </motion.p>
          <motion.div {...fade(0.8)} className="flex flex-col gap-1">
            <span className="label">Currently open to</span>
            <strong className="font-medium">{site.openTo}</strong>
          </motion.div>
          <motion.a
            {...fade(0.9)}
            href="#work"
            className="hidden flex-col items-center gap-3 md:flex"
            aria-label="Scroll to selected work"
          >
            <span className="label [writing-mode:vertical-rl]">Scroll</span>
            <span className="relative h-14 w-px overflow-hidden bg-line">
              <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-accent" />
            </span>
          </motion.a>
        </div>

        <motion.div {...fade(1)} className="mt-10 flex flex-wrap gap-3">
          <Magnetic>
            <Link href="#work" className="btn btn-fill">
              View selected work <span aria-hidden>↓</span>
            </Link>
          </Magnetic>
          <Magnetic>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Resume <span aria-hidden>↗</span>
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}
