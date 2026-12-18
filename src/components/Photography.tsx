import Link from "next/link";
import { getPhotos, pexelsProfile } from "@/lib/pexels";
import { PhotoEmpty, PhotoGrid } from "./PhotoGrid";
import { Section } from "./Section";

/** Home-page teaser: the first six photos. */
export async function Photography() {
  const photos = await getPhotos(6);
  return (
    <Section id="photography" tone="dark" title={<>Behind the <em>camera</em></>} note="Photographs I take when I step away from the screen.">
      {photos.length ? <PhotoGrid photos={photos} /> : <PhotoEmpty />}
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-lg font-medium">
        <Link href="/photography" className="draw">
          All photographs
        </Link>
        <a href={pexelsProfile} target="_blank" rel="noopener noreferrer" className="draw text-soft hover:text-fg">
          On Pexels
        </a>
      </div>
    </Section>
  );
}
