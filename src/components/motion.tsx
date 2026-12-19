"use client";

/*
 * Small motion helpers shared by every page. All of them:
 *  - do nothing for people who ask their OS for reduced motion
 *  - never leave content hidden if an observer fails (1.5 s failsafe)
 *  - skip pointer effects on touch screens
 */
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Fades content up (or tilts it up in 3D) the first time it scrolls into view. */
export function Reveal({
  children,
  as: Tag = "div",
  className = "",
  tilt = false,
  delay = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  tilt?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  // Toggles a class on the element directly: no re-render needed to reveal it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("is-visible");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      show();
      return;
    }
    let alive = false;
    const io = new IntersectionObserver(
      (entries) => {
        alive = true;
        if (entries.some((e) => e.isIntersecting)) {
          show();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    const failsafe = window.setTimeout(() => !alive && show(), 1500);
    return () => {
      io.disconnect();
      window.clearTimeout(failsafe);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal ${tilt ? "reveal-3d" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Leans its child a few degrees toward the cursor. */
export function Tilt({ children, className = "", max = 6 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasFinePointer()) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.classList.add("is-tilting");
        el.style.setProperty("--ry", `${(x * max).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * max).toFixed(2)}deg`);
      });
    };
    const leave = () => {
      el.classList.remove("is-tilting");
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, [max]);

  return (
    <div ref={ref} className={`tilt ${className}`}>
      {children}
    </div>
  );
}

/** Flips through the roles once in 3D, then settles on the final title. */
export function RoleFlip({ words, final }: { words: readonly string[]; final: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const show = async (text: string, key: boolean) => {
      el.classList.add("is-out");
      await sleep(230);
      if (cancelled) return;
      el.textContent = text;
      el.classList.toggle("text-accent", key);
      el.classList.remove("is-out");
      el.classList.add("is-in-start");
      void el.offsetWidth; // commit the start pose before animating in
      el.classList.remove("is-in-start");
      await sleep(380);
    };
    (async () => {
      await sleep(900);
      const sequence = [...words, final];
      for (let i = 0; i < sequence.length && !cancelled; i++) {
        const last = i === sequence.length - 1;
        await show(sequence[i], !last);
        if (!last) await sleep(1000);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [words, final]);

  return (
    <>
      <span className="sr-only">{final}</span>
      <span className="inline-block [perspective:600px]" aria-hidden="true">
        <span ref={ref} className="role-word">
          {final}
        </span>
      </span>
    </>
  );
}
