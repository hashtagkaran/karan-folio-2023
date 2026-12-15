import { Container } from "./Container";

/**
 * Plain section: a two-column head (title left, note right) over its content.
 * `title` may contain one <em> phrase, set in the serif accent.
 */
export function Section({
  id,
  title,
  note,
  children,
}: {
  id?: string;
  title: React.ReactNode;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-24 md:py-36">
      <Container>
        <div className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1.6fr_1fr] md:items-end">
          <h2 className="display text-[clamp(2.5rem,6vw,5.5rem)]">{title}</h2>
          {note && <p className="max-w-sm text-lg text-soft md:justify-self-end">{note}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
