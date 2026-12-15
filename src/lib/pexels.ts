import { cacheLife } from "next/cache";
import { pexelsProfileUrl, photoLinks } from "@/content/photos";

/**
 * Karan's photography, shown straight from Pexels' image servers.
 *
 * Default: the hand-picked list in `src/content/photos.ts` (no API key needed).
 * Optional: set PEXELS_API_KEY (and PEXELS_COLLECTION_ID) in `.env.local` to
 * pull a Pexels collection instead, so new photos appear without editing code.
 */

export type Photo = {
  id: number;
  src: string;
  width?: number;
  height?: number;
  alt: string;
  url: string; // the photo's page on Pexels
  avgColor: string;
};

export const pexelsProfile = process.env.PEXELS_PROFILE_URL || pexelsProfileUrl;

/** Pexels resizes on the fly: ?auto=compress&cs=tinysrgb&w=... */
export const pexelsImage = (id: number, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

function fromList(limit: number): Photo[] {
  return photoLinks
    .map(({ link, alt }) => {
      const id = Number(link.match(/(\d+)\/?(?:[?#].*)?$/)?.[1]);
      return id ? { id, src: pexelsImage(id), alt, url: link, avgColor: "#e4e4df" } : null;
    })
    .filter((p): p is Photo => p !== null)
    .slice(0, limit);
}

type PexelsPhoto = {
  id: number;
  type?: string;
  width: number;
  height: number;
  url: string;
  alt?: string;
  avg_color?: string;
};

async function fromApi(key: string, limit: number): Promise<Photo[]> {
  const get = async <T,>(path: string): Promise<T | null> => {
    try {
      const res = await fetch(`https://api.pexels.com/v1${path}`, { headers: { Authorization: key } });
      return res.ok ? ((await res.json()) as T) : null;
    } catch {
      return null;
    }
  };
  let id = process.env.PEXELS_COLLECTION_ID;
  if (!id) {
    const mine = await get<{ collections: { id: string; photos_count: number }[] }>("/collections?per_page=10");
    id = mine?.collections.find((c) => c.photos_count > 0)?.id;
  }
  if (!id) return [];
  const data = await get<{ media: PexelsPhoto[] }>(
    `/collections/${encodeURIComponent(id)}?type=photos&per_page=${Math.min(limit, 80)}`,
  );
  return (data?.media ?? [])
    .filter((m) => !m.type || m.type === "Photo")
    .map((m) => ({
      id: m.id,
      src: pexelsImage(m.id),
      width: m.width,
      height: m.height,
      alt: m.alt || "Photograph by Karan Singh",
      url: m.url,
      avgColor: m.avg_color || "#e4e4df",
    }));
}

export async function getPhotos(limit = 24): Promise<Photo[]> {
  "use cache";
  cacheLife("hours");
  const key = process.env.PEXELS_API_KEY;
  if (key) {
    const photos = await fromApi(key, limit);
    if (photos.length) return photos;
  }
  return fromList(limit);
}
