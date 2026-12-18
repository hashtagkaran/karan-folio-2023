import Image from "next/image";
import { products, socials, upcoming } from "@/content";
import { Section } from "./Section";

const newsletter = socials.find((s) => s.kind === "newsletter")!;

/** Shop. Shows what's coming until products.ts has items. */
export function Shop() {
  return (
    <Section id="shop" tone="lime" title={<>The <em>shop</em></>} note="Tools, assets and templates I make for designers and builders.">
      {products.length > 0 ? (
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <a key={p.slug} href={p.href} target="_blank" rel="noopener noreferrer" data-cursor="Buy" className="group block">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-ink/10">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    sizes="33vw"
                    className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-105"
                  />
                )}
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p>{p.price}</p>
              </div>
              <p className="mt-1 text-soft">{p.blurb}</p>
            </a>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-8 border-y border-line py-10 md:flex-row md:items-center md:justify-between">
          <p className="text-2xl tracking-tight md:text-3xl">
            Coming first: <span className="text-soft">{upcoming.join(", ")}.</span>
          </p>
          <a
            href={newsletter.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-ink px-6 font-medium transition-colors duration-200 hover:bg-ink hover:text-lime"
          >
            Get notified
          </a>
        </div>
      )}
    </Section>
  );
}
