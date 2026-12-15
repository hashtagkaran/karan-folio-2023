import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { Connect } from "@/components/Connect";
import { PhotoEmpty, PhotoGrid } from "@/components/PhotoGrid";
import { getPhotos, pexelsProfile } from "@/lib/pexels";

export const metadata: Metadata = { title: "Photography" };

export default async function PhotographyPage() {
  const photos = await getPhotos(60);
  return (
    <>
      <section className="pb-16 pt-40 md:pb-20 md:pt-52">
        <Container>
          <h1 className="display text-[clamp(3.5rem,11vw,10rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span className="rise">
                Behind the <em>camera</em>
              </span>
            </span>
          </h1>
          <p className="fade mt-8 max-w-xl text-xl text-soft">
            Photographs I take when I step away from the screen. Hosted on{" "}
            <a href={pexelsProfile} target="_blank" rel="noopener noreferrer" className="draw text-ink">
              Pexels
            </a>
            , free to use.
          </p>
        </Container>
      </section>
      <section className="pb-28 md:pb-40">
        <Container>{photos.length ? <PhotoGrid photos={photos} /> : <PhotoEmpty />}</Container>
      </section>
      <Connect />
    </>
  );
}
