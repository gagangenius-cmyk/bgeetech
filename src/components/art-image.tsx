import type { Art } from "@/lib/art";
import { cn } from "@/lib/utils";

/** Responsive illustrated banner (plain img + srcset: sharp on retina, light on phones, no image optimiser needed). */
/** `alt` describes the picture when it carries meaning (cards, screenshots); leave it empty only for pure decoration. */
export function ArtImage({ art, alt = "", className, priority = false, sizes = "(min-width: 1024px) 33vw, 100vw" }: { art: Art; alt?: string; className?: string; priority?: boolean; sizes?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={art.src}
      srcSet={art.srcSet}
      sizes={sizes}
      alt={alt}
      width={1600}
      height={900}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={cn("size-full object-cover", className)}
    />
  );
}
