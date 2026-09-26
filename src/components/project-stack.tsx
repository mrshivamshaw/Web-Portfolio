"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Project } from "@/data/projects";
import { GenerativeVisual } from "@/components/generative-visual";

function StackCard({
  project,
  index,
  total,
  progress,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const reduce = useReducedMotion();
  const start = index / total;
  const targetScale = 1 - (total - index - 1) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, index === total - 1 || reduce ? 0 : 0.35]);

  return (
    <div className="mb-6 md:sticky md:top-0 md:mb-0 md:flex md:h-screen md:items-center">
      <motion.article
        style={{ scale, ["--peek" as string]: `${index * 22}px` }}
        className="relative w-full origin-top overflow-hidden rounded-3xl border border-line bg-card md:top-[var(--peek)] md:grid md:h-[clamp(460px,70vh,600px)] md:grid-cols-[1fr_1.15fr]"
      >
        <div className="flex flex-col justify-between gap-8 p-7 md:p-10">
          <div className="label flex justify-between">
            <span>
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} — {project.category}
            </span>
            <span>{project.year}</span>
          </div>

          <div>
            {project.kind === "professional" && (
              <span className="mb-4 inline-block rounded-full border border-accent/40 px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-accent">
                Professional work
              </span>
            )}
            <h3 className="text-3xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-5xl">
              <Link href={`/work/${project.slug}`} className="transition-colors hover:text-accent">
                {project.title}
              </Link>
            </h3>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{project.tagline}</p>
          </div>

          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {project.stack.slice(0, 6).map((s) => (
                <span key={s} className="chip">{s}</span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-5">
              <Link href={`/work/${project.slug}`} className="btn btn-fill">
                Read case study <span aria-hidden>↗</span>
              </Link>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="link-underline text-sm font-medium">
                  Live ↗
                </a>
              )}
              {project.repo && (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="link-underline text-sm font-medium">
                  Code ↗
                </a>
              )}
            </div>
          </div>
        </div>

        <Link
          href={`/work/${project.slug}`}
          data-cursor="View case study ↗"
          aria-label={`${project.title} case study`}
          className="group relative block aspect-square overflow-hidden border-t border-line sm:aspect-[16/10] md:m-3 md:aspect-auto md:rounded-2xl md:border"
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} — ${project.tagline}`}
              fill
              sizes="(max-width: 768px) 100vw, 620px"
              className="object-cover object-left-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            />
          ) : (
            <GenerativeVisual project={project} index={index} />
          )}
        </Link>

        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-bg" />
      </motion.article>
    </div>
  );
}

export function ProjectStack({ projects }: { projects: Project[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <StackCard key={p.slug} project={p} index={i} total={projects.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
