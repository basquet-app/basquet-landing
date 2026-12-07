"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = { value: number; decimals?: number; prefix?: string; suffix?: string; signed?: boolean; className?: string };

const DURATION = 1200;
const format = (n: number, decimals: number, prefix: string, suffix: string, signed: boolean) => `${signed && n > 0 ? "+" : ""}${prefix}${n.toFixed(decimals)}${suffix}`;

// A number that counts up from zero the first time it scrolls into view. The page renders the final number, so without
// JavaScript or with motion turned off it simply shows it.
export function CountUp({ value, decimals = 0, prefix = "", suffix = "", signed = false, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    setShown(0);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / DURATION);
        setShown(value * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span ref={ref} className={className}>
      {format(shown, decimals, prefix, suffix, signed)}
    </span>
  );
}
