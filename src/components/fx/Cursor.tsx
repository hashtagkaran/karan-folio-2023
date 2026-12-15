"use client";

import { useEffect, useRef, useState } from "react";
import { motionOK } from "./useMotionOK";

/**
 * One cursor, three states: a small ink dot; a blue disc over links (with a
 * label from data-cursor="View"); and over [data-lens] a large white lens that
 * inverts the type beneath it. Follows with a light spring. Mouse only.
 */
export function Cursor() {
  const el = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!motionOK(true)) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = innerWidth / 2,
      y = innerHeight / 2,
      cx = x,
      cy = y,
      raf = 0;

    let seen = false;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        cx = x;
        cy = y;
        el.current?.classList.add("is-on");
      }
    };
    const onLeave = () => {
      seen = false;
      el.current?.classList.remove("is-on");
    };
    const onOver = (e: PointerEvent) => {
      const c = el.current;
      if (!c) return;
      const t = e.target as Element;
      const link = t.closest<HTMLElement>("a, button");
      const named = t.closest<HTMLElement>("[data-cursor]");
      const lens = !link && t.closest("[data-lens]");
      const l = named?.dataset.cursor ?? "";
      c.classList.toggle("is-label", !!l);
      c.classList.toggle("is-link", !!link && !l);
      c.classList.toggle("is-lens", !!lens);
      setLabel(l);
    };
    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      if (el.current) el.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("pointermove", onMove);
    addEventListener("pointerover", onOver);
    document.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerover", onOver);
      root.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={el} aria-hidden className="cursor">
      <span>{label}</span>
    </div>
  );
}
