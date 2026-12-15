import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content";

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.hero ?? project.thumb;
  return (
    <Link href={`/work/${project.slug}`} data-cursor="View" className="group block">
      <div className="overflow-hidden rounded-lg bg-line">
        {cover ? (
          <Image
            src={cover}
            alt={project.name}
            width={1248}
            height={424}
            sizes="(min-width: 1320px) 1224px, 100vw"
            className="h-auto w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.02]"
          />
        ) : (
          <div className="accent flex aspect-[3/1] items-center justify-center p-6 text-center text-3xl text-soft">
            {project.status === "coming-soon" ? "Coming soon" : "Visuals on the way"}
          </div>
        )}
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="text-xl font-semibold tracking-tight transition-colors group-hover:text-blue">{project.name}</h3>
        <p className="shrink-0 text-[15px] text-soft">{project.category}</p>
      </div>
      <p className="mt-1 text-soft">{project.summary}</p>
    </Link>
  );
}
