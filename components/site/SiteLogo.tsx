"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";

type SiteLogoProps = {
  /** `dark` = white lockup for charcoal nav; `light` = dark lockup for pale hero */
  tone?: "dark" | "light";
  className?: string;
};

export function SiteLogo({ tone = "dark", className }: SiteLogoProps) {
  const src =
    tone === "dark"
      ? "/images/brand/logo-on-dark.png"
      : "/images/brand/logo-on-light.png";

  return (
    <span
      className={cn(
        "relative inline-block h-7 w-[8.25rem] sm:h-10 sm:w-[13.5rem] md:h-11 md:w-[15rem]",
        className
      )}
    >
      <Image
        src={src}
        alt="Pinnacle Associates"
        fill
        sizes="(max-width: 640px) 168px, (max-width: 768px) 200px, 224px"
        priority
        className="object-contain object-left"
      />
    </span>
  );
}
