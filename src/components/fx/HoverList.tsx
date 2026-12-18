"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/content";
import { motionOK } from "./useMotionOK";

/** Big project rows; hovering one floats its image next to the cursor. */
export function HoverList({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const float = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!motionOK(true)) return;
    let x = 0,
      y = 0,
      fx = 0,
      fy = 0,
      raf = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
    };
    const tick = () => {
      fx += (x - fx) * 0.12;
      fy += (y - fy) * 0.12;
      const rot = Math.max(-12, Math.min(12, (x - fx) * 0.08));
      if (float.current) float.current.style.transform = `translate3d(${fx + 28}px, ${fy - 140}px, 0) rotate(${rot}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
    };
  }, []);

  const img = active?.hero ?? active?.thumb;

  return (
    <div onPointerLeave={() => setActive(null)}>
      <ul className="border-t border-line">
        {projects.map((p, i) => (
          <li key={p.slug} data-rv className="up border-b border-line" style={{ "--i": i } as React.CSSProperties}>
            <Link
              href={`/work/${p.slug}`}
              data-cursor="View"
              onPointerEnter={() => setActive(p)}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-4 py-6 md:gap-10 md:py-8"
            >
              <span className="display text-[clamp(2rem,4.6vw,4rem)] transition-[transform,color] duration-300 ease-[var(--ease-out)] group-hover:translate-x-3 group-hover:text-lime">
                {p.name}
              </span>
              <span className="hidden text-right text-[15px] text-soft sm:block">
                {p.status === "coming-soon" ? "Coming soon" : p.category}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div
        ref={float}
        aria-hidden
        className={`pointer-events-none fixed left-0 top-0 z-50 hidden w-[320px] overflow-hidden rounded-lg shadow-[0_24px_60px_-20px_rgb(0_0_0/0.35)] transition-opacity duration-300 md:block ${
          img ? "opacity-100" : "opacity-0"
        }`}
      >
        {img && <Image src={img} alt="" width={640} height={480} className="h-auto w-full" />}
      </div>
    </div>
  );
}
