import Image from "next/image";

import { cn } from "@/lib/utils";

type SitePhotoAspect = "16/9" | "4/5" | "1/1" | "3/4" | "21/9";

const aspectClasses: Record<SitePhotoAspect, string> = {
  "16/9": "aspect-video",
  "4/5": "aspect-[4/5]",
  "1/1": "aspect-square",
  "3/4": "aspect-[3/4]",
  "21/9": "aspect-[21/9]",
};

type SitePhotoProps = {
  aspect?: SitePhotoAspect;
  caption?: string;
  className?: string;
  dark?: boolean;
  src?: string;
  alt?: string;
  priority?: boolean;
  scrim?: boolean;
  imageClassName?: string;
  objectPosition?: string;
  sizes?: string;
};

export function SitePhoto({
  aspect = "16/9",
  caption,
  className,
  dark = false,
  src,
  alt = "",
  priority = false,
  scrim = true,
  imageClassName,
  objectPosition = "center center",
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px",
}: SitePhotoProps) {
  const hasImage = Boolean(src);

  return (
    <figure className={cn("group", className)}>
      <div
        className={cn(
          "relative overflow-hidden border border-hairline",
          aspectClasses[aspect],
          !hasImage && (dark ? "bg-charcoal" : "bg-concrete-warm")
        )}
      >
        {hasImage ? (
          <>
            <Image
              src={src!}
              alt={alt}
              fill
              priority={priority}
              className={cn("object-cover", imageClassName)}
              style={{ objectPosition }}
              sizes={sizes}
            />
            {scrim ? (
              <>
                <div
                  className="pointer-events-none absolute inset-0 bg-charcoal/25"
                  aria-hidden
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-charcoal/55"
                  aria-hidden
                />
              </>
            ) : null}
          </>
        ) : (
          <>
            <span
              aria-hidden
              className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r border-t border-steel/40"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-steel/40"
            />
            <div className="absolute inset-0 flex items-end p-4 sm:p-5">
              <span className="label-mono text-steel-dark">
                SITE PHOTO — REPLACE
              </span>
            </div>
          </>
        )}
      </div>
      {caption ? (
        <figcaption className="label-mono mt-2 text-steel-dark">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
