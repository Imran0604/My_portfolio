"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

// three.js only loads in the browser, after the page itself is visible.
const RobotScene = dynamic(() => import("./robot-scene"), { ssr: false, loading: () => null });

/** Live "prefers-reduced-motion" setting (false while pre-rendering). */
function useReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function HeroScene({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [running, setRunning] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // Fade the canvas in once the scene has had a moment to build.
    const t = window.setTimeout(() => setReady(true), 250);
    const el = ref.current;
    let io: IntersectionObserver | undefined;
    if (el && "IntersectionObserver" in window) {
      // Stop rendering frames when the hero is scrolled out of view.
      io = new IntersectionObserver(([entry]) => setRunning(entry.isIntersecting), { rootMargin: "100px" });
      io.observe(el);
    }
    return () => {
      window.clearTimeout(t);
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
    >
      <RobotScene running={running} animate={!reduced} />
    </div>
  );
}
