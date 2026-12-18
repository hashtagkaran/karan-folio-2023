import { Container } from "./Container";

export type Tone = "light" | "dark" | "lime";

const TONE: Record<Tone, string> = {
  light: "",
  dark: "tone-dark sheet",
  lime: "tone-lime sheet",
};

/**
 * Section with a two-column head (title left, note right) over its content.
 * `title` may contain one <em> phrase. `tone` switches the ground: light bone,
 * ink, or lime; the darker two slide in like a sheet.
 */
export function Section({
  id,
  title,
  note,
  tone = "light",
  children,
}: {
  id?: string;
  title: React.ReactNode;
  note?: string;
  tone?: Tone;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`py-24 md:py-36 ${TONE[tone]}`}>
      <Container>
        <div data-rv className="mb-12 grid gap-6 md:mb-16 md:grid-cols-[1.6fr_1fr] md:items-end">
          <h2 className="display text-[clamp(2.5rem,6vw,5.5rem)]">
            <span className="mask">
              <span>{title}</span>
            </span>
          </h2>
          {note && <p className="up max-w-sm text-lg text-soft md:justify-self-end" style={{ "--i": 3 } as React.CSSProperties}>{note}</p>}
        </div>
        {children}
      </Container>
    </section>
  );
}
