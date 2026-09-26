"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { marquee } from "@/data/site";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

export function Marquee({ baseVelocity = -2.2 }: { baseVelocity?: number }) {
  const reduce = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skew = useTransform(velocity, [-2000, 2000], [6, -6], { clamp: true });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    move += direction.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const items = [...marquee, ...marquee];
  return (
    <section className="overflow-hidden border-y border-line py-3" aria-label="Areas of expertise">
      <motion.div className="flex w-max" style={{ x, skewX: reduce ? 0 : skew }}>
        {items.map((m, i) => (
          <span
            key={i}
            className="flex items-center whitespace-nowrap text-base font-semibold tracking-tight md:text-2xl"
            aria-hidden={i >= marquee.length}
          >
            <span className={`px-4 ${i % 2 === 1 ? "text-outline" : ""}`}>{m}</span>
            <b className="text-sm text-accent md:text-lg">✳</b>
          </span>
        ))}
      </motion.div>
    </section>
  );
}
