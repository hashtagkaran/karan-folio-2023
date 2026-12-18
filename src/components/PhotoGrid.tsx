import type { Photo } from "@/lib/pexels";

/**
 * Masonry columns of photos, served and resized by Pexels' own image CDN
 * (so a plain <img> with srcset rather than next/image). Each opens on Pexels.
 */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  return (
    <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
      {photos.map((p, i) => (
        <a
          key={p.id}
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Open"
          data-rv
          className="up group mb-6 block break-inside-avoid overflow-hidden rounded-lg"
          style={{ backgroundColor: p.avgColor, "--i": i % 3 } as React.CSSProperties}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${p.src.replace(/w=\d+/, "w=900")}`}
            srcSet={[600, 900, 1400].map((w) => `${p.src.replace(/w=\d+/, `w=${w}`)} ${w}w`).join(", ")}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            alt={p.alt}
            width={p.width}
            height={p.height}
            loading={i < 3 ? "eager" : "lazy"}
            decoding="async"
            className="h-auto w-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        </a>
      ))}
    </div>
  );
}

/** Shown only if the photo list is empty. */
export function PhotoEmpty() {
  return (
    <div className="grid gap-6 sm:grid-cols-3" aria-label="Photography coming soon">
      {["aspect-[4/5]", "aspect-[4/3] sm:mt-16", "aspect-[3/4]"].map((c) => (
        <div key={c} className={`${c} rounded-lg bg-line`} />
      ))}
      <p className="accent text-2xl text-soft sm:col-span-3">Photographs are on their way.</p>
    </div>
  );
}
