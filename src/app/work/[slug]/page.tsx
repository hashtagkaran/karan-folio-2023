import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content";
import { Container } from "@/components/Container";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <article>
      <section className="pb-16 pt-36 md:pt-48">
        <Container>
          <Link href="/work" className="draw text-[15px] text-soft">
            All work
          </Link>
          <h1 className="display mt-10 text-[clamp(3.25rem,9vw,8.5rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise">{project.name}</span>
            </span>
          </h1>
          <div className="fade mt-10 grid gap-8 border-t border-line pt-8 md:grid-cols-[1fr_2fr]">
            <p className="text-soft">
              {project.category}
              {project.status === "coming-soon" && " · Coming soon"}
            </p>
            <p className="max-w-2xl text-xl leading-relaxed">{project.description ?? project.summary}</p>
          </div>
        </Container>
      </section>

      {(project.hero || project.gallery.length > 0) && (
        <Container className="space-y-8 pb-28">
          {project.hero && (
            <Image
              src={project.hero}
              alt={project.name}
              width={1248}
              height={424}
              priority
              sizes="(min-width: 1320px) 1224px, 100vw"
              className="h-auto w-full rounded-lg bg-line"
            />
          )}
          <div className="grid gap-8 md:grid-cols-2">
            {project.gallery.map((src) => (
              <Image
                key={src}
                src={src}
                alt={`${project.name} screen`}
                width={1600}
                height={1200}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full rounded-lg bg-line"
              />
            ))}
          </div>
        </Container>
      )}

      <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block border-t border-line py-24 md:py-32">
        <Container>
          <p className="text-soft">Next project</p>
          <p className="display mt-3 text-[clamp(2.75rem,7vw,6.5rem)] transition-colors duration-200 group-hover:text-blue">
            {next.name}
          </p>
        </Container>
      </Link>
    </article>
  );
}
