"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

type Seg = { text: string; accent?: boolean };

function Word({
  children,
  progress,
  range,
  accent,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent?: boolean;
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span style={still ? undefined : { opacity }} className={accent ? "serif-em text-accent" : undefined}>
      {children}{" "}
    </motion.span>
  );
}

/**
 * Paragraph whose words light up one by one as it scrolls through the viewport.
 * The DOM structure is identical with or without reduced motion (only styles differ),
 * so server and client HTML always match.
 */
export function ScrollText({ segments, className }: { segments: Seg[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = segments.flatMap((s) => s.text.split(" ").filter(Boolean).map((w) => ({ w, accent: s.accent })));

  return (
    <p ref={ref} className={className}>
      {words.map(({ w, accent }, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          accent={accent}
          still={Boolean(reduce)}
        >
          {w}
        </Word>
      ))}
    </p>
  );
}
