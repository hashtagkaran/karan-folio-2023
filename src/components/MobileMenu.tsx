"use client";

import Link from "next/link";
import { useState } from "react";
import { nav } from "@/content";

/** Full-screen menu for small screens. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className={`relative z-50 min-h-11 px-1 text-[15px] font-medium sm:hidden ${open ? "text-ink" : ""}`}
      >
        {open ? "Close" : "Menu"}
      </button>
      <div
        className={`fixed inset-0 z-40 flex flex-col justify-end bg-paper px-5 pb-16 text-ink transition-opacity duration-300 sm:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul>
          {[{ label: "Home", href: "/" }, ...nav].map((n, i) => (
            <li key={n.href} className="overflow-hidden">
              <Link
                href={n.href}
                onClick={() => setOpen(false)}
                className="display block py-1 text-[13vw] transition-transform duration-500 ease-[var(--ease-out)]"
                style={{ transform: open ? "none" : "translateY(100%)", transitionDelay: `${open ? 80 + i * 50 : 0}ms` }}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
