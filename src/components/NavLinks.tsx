"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/content";

/** Desktop nav; marks the current section. */
export function NavLinks() {
  const path = usePathname();
  return (
    <>
      {nav.map((item) => {
        const current = !item.href.includes("#") && (path === item.href || path.startsWith(item.href + "/"));
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={current ? "page" : undefined}
            className="draw hidden pb-0.5 sm:inline"
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
