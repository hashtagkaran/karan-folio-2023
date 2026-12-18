import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content";
import { Container } from "./Container";

/** Personal intro on the home page: portrait, short story, a few facts. */
export function AboutMe() {
  return (
    <section className="py-24 md:py-36">
      <Container className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-20">
        <div data-rv className="up group relative">
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-lg bg-lime transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-x-5 group-hover:translate-y-5 md:translate-x-5 md:translate-y-5" />
          <Image
          src="/img/hero-img.png"
          alt={`Portrait of ${profile.name}`}
          width={800}
          height={800}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="relative h-auto w-full rounded-lg bg-line grayscale transition-[transform,filter] duration-500 group-hover:grayscale-0 ease-[var(--ease-out)] group-hover:-translate-x-1 group-hover:-translate-y-1"
          />
        </div>
        <div>
          <h2 data-rv className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            <span className="mask">
              <span>
                Hey, I&apos;m <em>Karan</em>
              </span>
            </span>
          </h2>
          <p data-rv className="up mt-8 max-w-xl text-xl leading-relaxed">{profile.intro}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
            {profile.facts.map((f, i) => (
              <div key={f.label} data-rv className="up" style={{ "--i": i } as React.CSSProperties}>
                <dt className="text-[15px] text-soft">{f.label}</dt>
                <dd className="mt-1 font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
          <Link href="/about" className="draw mt-10 inline-block text-lg font-medium">
            The longer story
          </Link>
        </div>
      </Container>
    </section>
  );
}
