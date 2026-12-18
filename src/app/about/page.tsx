import type { Metadata } from "next";
import Image from "next/image";
import { education, profile, skills } from "@/content";
import { Container } from "@/components/Container";
import { Section } from "@/components/Section";
import { ExperienceList } from "@/components/ExperienceList";
import { VentureList } from "@/components/VentureList";
import { Connect } from "@/components/Connect";
import { formatMonth } from "@/lib/format";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <section className="pb-20 pt-40 md:pt-52">
        <Container className="grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:items-end">
          <div>
            <h1 className="display text-[clamp(3.5rem,10vw,9rem)]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span className="rise">
                  Hey, I&apos;m <em>Karan</em>
                </span>
              </span>
            </h1>
            <div className="fade mt-10 max-w-2xl space-y-5 text-xl leading-relaxed">
              {profile.bio.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
          <Image
            src="/img/hero-img.png"
            alt={profile.name}
            width={800}
            height={800}
            priority
            className="fade h-auto w-full rounded-lg bg-line"
          />
        </Container>
      </section>

      <Section title={<>How I <em>work</em></>}>
        <ol className="grid gap-x-10 gap-y-12 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {profile.approach.map((a) => (
            <li key={a.title}>
              <h3 className="text-2xl font-semibold tracking-tight">{a.title}</h3>
              <p className="mt-3 text-soft">{a.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="ventures" title={<>Things I <em>started</em></>}>
        <VentureList />
      </Section>

      <Section tone="dark" title={<>Where I&apos;ve <em>shipped</em></>}>
        <ExperienceList />
      </Section>

      <Section title={<>Toolkit &amp; <em>schooling</em></>}>
        <div className="grid gap-12 border-t border-line pt-10 md:grid-cols-4">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="font-semibold capitalize">{group}</h3>
              <ul className="mt-3 space-y-1 text-soft">
                {items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h3 className="font-semibold">Education</h3>
            <ul className="mt-3 space-y-4 text-soft">
              {education.map((e) => (
                <li key={e.school}>
                  <span className="block text-fg">{e.qualification}</span>
                  {e.school}, {formatMonth(e.start).slice(-4)} to {formatMonth(e.end).slice(-4)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Connect />
    </>
  );
}
