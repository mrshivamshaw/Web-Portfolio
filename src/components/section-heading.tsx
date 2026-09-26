"use client";

import { motion, useReducedMotion } from "motion/react";
import { SplitReveal } from "@/components/split-reveal";

export function SectionHeading({
  index,
  title,
  description,
  id,
}: {
  index: string;
  title: string;
  description?: string;
  id?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div className="relative mb-12 flex flex-col gap-4 pt-6 md:flex-row md:items-end md:justify-between">
      <motion.span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-line"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="flex items-baseline gap-4">
        <span className="label">{index}</span>
        <SplitReveal
          as="h2"
          id={id}
          inView
          stagger={0.08}
          className="text-3xl font-semibold tracking-tight md:text-5xl"
          tokens={[{ text: title }]}
        />
      </div>
      {description && (
        <motion.p
          className="max-w-md text-muted md:text-right"
          initial={reduce ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
