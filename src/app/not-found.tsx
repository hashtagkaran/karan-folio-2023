import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-end pb-24 pt-40">
      <Container>
        <h1 className="display text-[clamp(4rem,16vw,14rem)]">
          <em>Lost?</em>
        </h1>
        <p className="mt-6 text-xl text-soft">This page doesn&apos;t exist.</p>
        <Link
          href="/"
          className="mt-10 inline-flex min-h-12 items-center rounded-full bg-ink px-7 font-medium text-paper transition-colors hover:bg-lime hover:text-ink"
        >
          Back home
        </Link>
      </Container>
    </section>
  );
}
