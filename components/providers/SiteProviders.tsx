"use client";

import { HeroHandoffProvider } from "@/components/hero/HeroHandoffContext";
import { ScrollToTopOnNavigate } from "@/components/providers/ScrollToTopOnNavigate";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import type { ReactNode } from "react";

export function SiteProviders({ children }: { children: ReactNode }) {
  return (
    <SmoothScrollProvider>
      {/* Handoff must wrap scroll-reset so hero top state is registered */}
      <HeroHandoffProvider>
        <ScrollToTopOnNavigate />
        {children}
      </HeroHandoffProvider>
    </SmoothScrollProvider>
  );
}
