"use client";

import { useEffect, useRef } from "react";
import { motionOK } from "./useMotionOK";
import { Star } from "./Star";

/**
 * Running strip. Speeds up with scroll velocity and flips direction with the
 * scroll direction.
 */
export function Marquee({
  items,
  className = "",
  speed = 1,
  reverse = false,
  starClass = "text-lime",
}: {
  items: readonly string[];
  className?: string;
  speed?: number;
  reverse?: boolean;
  starClass?: string;
}) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || !motionOK()) return;
    let x = 0,
      dir = reverse ? 1 : -1,
      boost = 0,
      lastY = scrollY,
      raf = 0,
      visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const onScroll = () => {
      const dy = scrollY - lastY;
      lastY = scrollY;
      if (dy !== 0) dir = (dy > 0 ? -1 : 1) * (reverse ? -1 : 1);
      boost = Math.min(Math.abs(dy) * 0.6, 30);
    };
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const half = el.scrollWidth / 2;
      x += dir * (speed * 1.2 + boost);
      boost *= 0.9;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    raf = requestAnimationFrame(tick);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [reverse, speed]);

  // Repeat enough to overflow wide screens, then duplicate for a seamless loop.
  const row = Array.from({ length: 4 }, () => items).flat();
  const half = (
    <>
      {row.map((t, i) => (
        <span key={i} className="flex shrink-0 items-center">
          <span className={`px-[0.35em] ${i % 2 ? "accent" : ""}`}>{t}</span>
          <Star className={`mx-[0.3em] h-[0.36em] w-[0.36em] shrink-0 ${starClass}`} />
        </span>
      ))}
    </>
  );

  return (
    <div
      className={`relative z-10 overflow-hidden whitespace-nowrap py-5 md:py-7 ${className}`}
      aria-label={items.join(", ")}
    >
      <div ref={track} className="display flex w-max text-[clamp(2.25rem,5.5vw,4.75rem)] will-change-transform" aria-hidden>
        {half}
        {half}
      </div>
    </div>
  );
}
