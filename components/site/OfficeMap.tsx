"use client";

import { useMediaQuery } from "@react-hook/media-query";
import { MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

const mapsUrl = "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(siteConfig.address + ", Gujarat");

// Project the center of the Yusuf Corner Google Maps result into Web Mercator.
const zoom = 16;
const lat = 22.8454389;
const lng = 74.2497864;
const center = {
  x: ((lng + 180) / 360) * 2 ** zoom,
  y: ((1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2) * 2 ** zoom,
};
const tileSize = 256;

function MapPreview() {
  const wide = useMediaQuery("(min-width: 430px)");
  const columns = wide ? [-1, 0, 1, 2] : [0, 1];
  return (
    <div className="relative h-[288px] overflow-hidden bg-sage">
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${siteConfig.address} in Google Maps`}
        className="absolute inset-0 overflow-hidden focus-visible:outline-offset-[-3px]"
      >
        {[-1, 0].flatMap((row) =>
          columns.map((column) => {
            const x = Math.floor(center.x) + column;
            const y = Math.floor(center.y) + row;
            return (
              <span
                aria-hidden
                key={`${x}-${y}`}
                className="absolute bg-cover"
                style={{
                  width: tileSize,
                  height: tileSize,
                  left: `calc(50% + ${Math.round((x - center.x) * tileSize)}px)`,
                  top: `calc(50% + ${Math.round((y - center.y) * tileSize)}px)`,
                  backgroundImage: `url(https://tile.openstreetmap.org/${zoom}/${x}/${y}.png)`,
                }}
              />
            );
          })
        )}
        <span className="absolute bottom-1/2 left-1/2 flex -translate-x-1/2 flex-col items-center">
          <span className="rounded bg-ivory px-3 py-1 text-sm font-semibold text-heading shadow">
            Yusuf Corner
          </span>
          <MapPin className="size-10 fill-primary text-white drop-shadow-md" />
        </span>
        <span className="absolute bottom-6 left-3 flex items-center gap-2 rounded-full bg-heading px-4 py-3 text-sm font-medium text-white">
          Open in Google Maps <ArrowUpRight size={16} />
        </span>
      </a>
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute right-0 bottom-0 bg-white/95 px-1 text-xs text-heading underline"
      >
        &copy; OpenStreetMap contributors
      </a>
    </div>
  );
}

export function OfficeMap({ src }: { src: string }) {
  const compact = useMediaQuery("(max-width: 767px)");
  return (
    <div className="mt-16 overflow-hidden border border-hairline">
      {compact ? (
        <MapPreview />
      ) : (
        <iframe
          title="Pinnacle Associates office location"
          src={src}
          className="block h-96 w-full border-0 max-md:hidden"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}
