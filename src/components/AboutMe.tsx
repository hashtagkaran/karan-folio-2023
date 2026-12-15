import Image from "next/image";
import Link from "next/link";
import { profile } from "@/content";
import { Container } from "./Container";

/** Personal intro on the home page: portrait, short story, a few facts. */
export function AboutMe() {
  return (
    <section className="py-24 md:py-36">
      <Container className="grid gap-12 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-center md:gap-20">
        <Image
          src="/img/hero-img.png"
          alt={`Portrait of ${profile.name}`}
          width={800}
          height={800}
          sizes="(min-width: 768px) 40vw, 100vw"
          className="h-auto w-full rounded-lg bg-line"
        />
        <div>
          <h2 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            Hey, I&apos;m <em>Karan</em>
          </h2>
          <p className="mt-8 max-w-xl text-xl leading-relaxed">{profile.intro}</p>
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8">
            {profile.facts.map((f) => (
              <div key={f.label}>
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
