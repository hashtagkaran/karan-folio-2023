import Link from "next/link";
import { profile, ventures } from "@/content";
import { Container } from "./Container";

export function Hero() {
  const founder = ventures.find((v) => v.role === "Founder");
  const lines: React.ReactNode[] = [
    "I build products,",
    <em key="c">communities</em>,
    "and tools for",
    "people who make things.",
  ];
  return (
    <section className="flex min-h-[100svh] flex-col justify-end pb-16 pt-32 md:pb-24">
      <Container className="hero-out">
        <h1
          data-lens
          className="display text-[clamp(3rem,min(8.4vw,12.5svh),8.5rem)]"
          aria-label="I build products, communities and tools for people who make things."
        >
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-[0.08em]" aria-hidden>
              <span className="rise" style={{ "--i": i } as React.CSSProperties}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        <div className="fade mt-14 grid gap-10 border-t border-line pt-8 md:mt-20 md:grid-cols-[1.2fr_1fr_auto] md:items-start">
          <p className="max-w-md text-lg text-soft">{profile.subheadline}</p>
          {founder && (
            <a href={founder.href} target="_blank" rel="noopener noreferrer" className="group text-lg">
              <span className="text-soft">Now building</span>
              <span className="mt-1 block font-semibold">
                <span className="draw">{founder.name}</span> <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </a>
          )}
          <Link
            href="/work"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 font-medium text-paper transition-colors duration-200 hover:bg-lime hover:text-ink"
          >
            See the work
          </Link>
        </div>
      </Container>
    </section>
  );
}
