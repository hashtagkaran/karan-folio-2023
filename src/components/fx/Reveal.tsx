"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Marks every [data-rv] element with data-in the first time it scrolls into
 * view. CSS in globals.css (.mask, .up, heading <em>) does the animating, and
 * only when <html> has the `motion` class.
 */
export function Reveal() {
  const path = usePathname();
  useEffect(() => {
    if (!document.documentElement.classList.contains("motion")) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.in = "";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-rv]:not([data-in])").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [path]);
  return null;
}
