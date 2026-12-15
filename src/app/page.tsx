import { profile, projects } from "@/content";
import { Section } from "@/components/Section";
import { Hero } from "@/components/Hero";
import { VentureList } from "@/components/VentureList";
import { Connect } from "@/components/Connect";
import { Shop } from "@/components/Shop";
import { Marquee } from "@/components/fx/Marquee";
import { HoverList } from "@/components/fx/HoverList";
import { AboutMe } from "@/components/AboutMe";
import { Photography } from "@/components/Photography";

export default function Home() {
  return (
    <>
      <Hero />

      <Marquee items={profile.marquee} className="border-y border-line" speed={0.7} />

      <AboutMe />

      <Section title={<>Selected <em>work</em></>} note="Web and mobile products I've designed, from concept to launch.">
        <HoverList projects={projects} />
      </Section>

      <Section id="ventures" title={<>Things I <em>started</em></>} note="Companies, communities and tools I've built outside the day job.">
        <VentureList />
      </Section>

      <Photography />

      <Shop />

      <Connect />
    </>
  );
}
