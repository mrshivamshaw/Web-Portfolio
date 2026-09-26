"use client";

import { motion, useReducedMotion } from "motion/react";

export type Token = { text: string; em?: boolean; className?: string; maskClassName?: string; after?: React.ReactNode };

/**
 * Headline reveal: each word slides up from behind a mask.
 * The full sentence is exposed via aria-label so screen readers and crawlers read it naturally.
 */
export function SplitReveal({
  tokens,
  as: Tag = "h1",
  className,
  id,
  delay = 0,
  stagger = 0.06,
  inView = false,
}: {
  tokens: Token[];
  as?: "h1" | "h2" | "p";
  className?: string;
  id?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
}) {
  const reduce = useReducedMotion();
  const words = tokens.flatMap((t) => t.text.split(" ").filter(Boolean).map((w) => ({ ...t, text: w })));
  const label = tokens.map((t) => t.text).join(" ");
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      id={id}
      className={className}
      aria-label={label}
      initial="hidden"
      {...(inView ? { whileInView: "show", viewport: { once: true, margin: "-60px" } } : { animate: "show" })}
      variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : stagger, delayChildren: delay } } }}
    >
      {words.map((w, i) => (
        <span key={i} className={`word-mask ${w.maskClassName ?? ""}`} aria-hidden>
          <motion.span
            className={`inline-block ${w.className ?? ""}`}
            variants={{
              hidden: reduce ? { y: 0 } : { y: "110%" },
              show: { y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w.em ? <em>{w.text}</em> : w.text}
            {w.after}
          </motion.span>
          {i < words.length - 1 && "\u00A0"}
        </span>
      ))}
    </MotionTag>
  );
}
