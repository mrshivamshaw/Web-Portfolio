"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { experience, education } from "@/data/experience";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="experience" className="container-x scroll-mt-20 py-24" aria-labelledby="experience-title">
      <SectionHeading
        index="02"
        id="experience-title"
        title="Experience"
        description="Where I've shipped — enterprise platforms, AI startups and agency work."
      />

      <ol ref={listRef} className="relative">
        {/* timeline rail */}
        <span aria-hidden className="absolute bottom-0 left-[11px] top-0 hidden w-px bg-line md:block" />
        <motion.span
          aria-hidden
          style={{ scaleY: reduce ? 1 : fill }}
          className="absolute bottom-0 left-[11px] top-0 hidden w-px origin-top bg-accent md:block"
        />

        {experience.map((job, i) => {
          const current = job.roles.some((r) => r.end === "Present");
          return (
            <li key={job.company} className="relative">
              <Reveal delay={i * 0.04}>
                <article className="sweep grid gap-6 rounded-2xl py-10 md:grid-cols-[24px_1fr_2fr] md:gap-8 md:px-4 md:-mx-4">
                  <div className="relative hidden md:block">
                    <motion.span
                      aria-hidden
                      className="absolute left-[6px] top-2 h-[11px] w-[11px] rounded-full border-2 border-bg bg-line"
                      whileInView={{ backgroundColor: "var(--accent)", scale: [1, 1.5, 1] }}
                      viewport={{ once: true, margin: "-45% 0px -45% 0px" }}
                      transition={{ duration: 0.6 }}
                    />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-semibold tracking-tight">
                        {job.url ? (
                          <a href={job.url} target="_blank" rel="noopener noreferrer" className="link-underline">
                            {job.company}
                          </a>
                        ) : (
                          job.company
                        )}
                      </h3>
                      {current && (
                        <span className="flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 font-mono text-[0.65rem] uppercase tracking-wider text-muted">
                          <span className="pulse !h-1.5 !w-1.5" /> Current
                        </span>
                      )}
                    </div>
                    <ul className="mt-4 space-y-3">
                      {job.roles.map((r) => (
                        <li key={r.title + r.start}>
                          <div className="font-medium">{r.title}</div>
                          <div className="label">
                            {r.start} — {r.end}
                            {r.location ? ` · ${r.location}` : ""}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    {job.summary && <p className="mb-4 text-muted">{job.summary}</p>}
                    <ul className="space-y-3">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {job.stack.map((s) => (
                        <span key={s} className="chip">{s}</span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
              {i < experience.length - 1 && <div className="h-px bg-line md:ml-12" aria-hidden />}
            </li>
          );
        })}
      </ol>

      <div className="mt-16 grid gap-6 border-t border-line pt-10 md:grid-cols-[1fr_2fr]">
        <h3 className="label pt-1">Education</h3>
        <ul className="space-y-6">
          {education.map((e) => (
            <li key={e.school} className="flex flex-col justify-between gap-1 sm:flex-row">
              <div>
                <div className="font-medium">{e.degree}</div>
                <div className="text-muted">{e.school}</div>
              </div>
              <span className="label">{e.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
