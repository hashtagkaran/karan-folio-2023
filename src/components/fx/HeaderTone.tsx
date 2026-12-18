"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Lets the fixed header take on the ground of the section beneath it, by
 * setting data-tone="dark" | "lime" on <html>.
 */
export function HeaderTone() {
  const path = usePathname();
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const check = () => {
      raf = 0;
      const below = document.elementsFromPoint(8, 60).find((el) => !el.closest("header"));
      const tone = below?.closest(".tone-dark, .tone-lime");
      root.dataset.tone = tone ? (tone.classList.contains("tone-dark") ? "dark" : "lime") : "";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [path]);
  return null;
}
