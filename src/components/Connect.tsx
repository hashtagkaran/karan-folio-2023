import { profile, socials } from "@/content";
import { Container } from "./Container";

export function Connect() {
  return (
    <section className="bg-ink py-28 text-paper md:py-40">
      <Container>
        <p className="display text-[clamp(2.5rem,6vw,5.5rem)]">
          Have something <em className="!text-paper">in mind?</em>
        </p>
        <a
          href={`mailto:${profile.email}`}
          data-cursor="Write"
          className="mt-10 inline-block break-all text-[clamp(1.5rem,3.4vw,3rem)] font-medium tracking-tight text-paper/80 transition-colors duration-200 hover:text-paper"
        >
          <span className="draw">{profile.email}</span>
        </a>
        <ul className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-paper/15 pt-8 text-[15px] text-paper/70">
          {socials.map((s) => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="draw hover:text-paper">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
