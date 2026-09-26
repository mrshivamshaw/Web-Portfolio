"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Two-part cursor: a small dot that tracks the pointer exactly, and a trailing
 * ring that grows over interactive elements and turns into a label pill over
 * elements with [data-cursor="..."]. Fine pointers only; respects reduced motion.
 */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      setVisible(true);
      const el = e.target as HTMLElement | null;
      const labelled = el?.closest<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor ?? null);
      setHovering(Boolean(el?.closest("a, button, input, textarea, [role='button'], label")));
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    const leave = () => setVisible(false);
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, []);

  if (!enabled) return null;

  const ringSize = label ? "" : hovering ? "h-12 w-12" : "h-8 w-8";
  return (
    <>
      <div ref={ringRef} className="pointer-events-none fixed left-0 top-0 z-[90]" aria-hidden>
        <div
          className={`-translate-x-1/2 -translate-y-1/2 transition-[width,height,padding,opacity,background-color,border-color,transform] duration-300 ease-out ${
            visible ? "opacity-100" : "opacity-0"
          } ${pressed ? "scale-90" : "scale-100"} ${
            label
              ? "whitespace-nowrap rounded-full bg-accent px-4 py-2 text-xs font-medium text-white"
              : `rounded-full border ${hovering ? "border-accent bg-accent/10" : "border-fg/40"} ${ringSize}`
          }`}
        >
          {label}
        </div>
      </div>
      <div ref={dotRef} className="pointer-events-none fixed left-0 top-0 z-[91]" aria-hidden>
        <div
          className={`h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent transition-opacity duration-200 ${
            visible && !label ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </>
  );
}
