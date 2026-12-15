import type { Metadata } from "next";
import { Connect } from "@/components/Connect";
import { Container } from "@/components/Container";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <>
      <section className="pb-20 pt-40 md:pt-52">
        <Container>
          <h1 className="display text-[clamp(3.5rem,11vw,10rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise">
                Let&apos;s <em>talk</em>
              </span>
            </span>
          </h1>
          <p className="fade mt-8 max-w-xl text-xl text-soft">
            Product design, 2MP Club, a collaboration, or anything you&apos;re building. Email is the fastest way to
            reach me.
          </p>
        </Container>
      </section>
      <Connect />
    </>
  );
}
