import type { Metadata } from "next";
import { projects } from "@/content";
import { Container } from "@/components/Container";
import { ProjectCard } from "@/components/ProjectCard";
import { Connect } from "@/components/Connect";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <>
      <section className="pb-16 pt-40 md:pb-24 md:pt-52">
        <Container>
          <h1 className="display text-[clamp(3.5rem,11vw,10rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise">
                Selected <em>work</em>
              </span>
            </span>
          </h1>
          <p className="fade mt-8 max-w-xl text-xl text-soft">Products I&apos;ve designed across web and mobile.</p>
        </Container>
      </section>
      <section className="pb-28 md:pb-40">
        <Container className="grid gap-y-24">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </Container>
      </section>
      <Connect />
    </>
  );
}
