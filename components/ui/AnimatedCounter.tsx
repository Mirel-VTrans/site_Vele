"use client";

/**
 * AnimatedCounter
 *
 * Displays a number that counts up from 0 to `value` over 2 seconds
 * using a fixed-step interval (60 steps → ~33 ms per step).
 *
 * The animation starts exactly once when `inView` transitions to true.
 * A ref flag (`started`) prevents the interval from being re-created on
 * subsequent renders after the count has already begun.
 *
 * Usage:
 *   <AnimatedCounter value={60} suffix="+" inView={inView} />
 *   → renders "0" → "1" → … → "60+"
 */

import { useEffect, useRef, useState } from "react";

/** Props for the AnimatedCounter component */
interface AnimatedCounterProps {
  /** The final integer value to count up to */
  value: number;
  /** String appended after the number (e.g. "+", "K+", "%") */
  suffix: string;
  /** When true the counting animation begins (passed from parent's useInView) */
  inView: boolean;
}

export default function AnimatedCounter({ value, suffix, inView }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);

  // Prevents restarting the animation if the component re-renders
  // after the count has already started
  const started = useRef(false);

  useEffect(() => {
    // Guard: only start once, and only when visible
    if (!inView || started.current) return;
    started.current = true;

    const DURATION_MS = 2000; // total animation time in milliseconds
    const STEPS = 60;         // number of increments (matches ~60 fps)
    const increment = value / STEPS;

    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      // Round to integer and clamp to final value to avoid floating-point drift
      current = Math.min(Math.round(increment * step), value);
      setCount(current);

      if (step >= STEPS) clearInterval(timer);
    }, DURATION_MS / STEPS);

    // Cleanup: clear the interval if the component unmounts mid-animation
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    // counter-number applies font-variant-numeric: tabular-nums
    // so digits don't cause layout shift as they change width
    <span className="counter-number">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
