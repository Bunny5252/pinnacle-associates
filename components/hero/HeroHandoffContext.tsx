"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";

import { setHeroTopReset } from "@/lib/lenis-control";

type HeroHandoffContextValue = {
  handoffComplete: boolean;
  heroPinned: boolean;
  setHandoffComplete: (value: boolean) => void;
  setHeroPinned: (value: boolean) => void;
  /** Put hero/nav back into the scroll-top state (logo / route reset). */
  resetHeroToTop: () => void;
};

const HeroHandoffContext = createContext<HeroHandoffContextValue | null>(null);

export function HeroHandoffProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [handoffComplete, setHandoffCompleteState] = useState(false);
  const [heroPinned, setHeroPinnedState] = useState(false);

  const setHandoffComplete = useCallback((value: boolean) => {
    setHandoffCompleteState(value);
    if (value) {
      document.body.removeAttribute("data-hero-pinned");
    }
  }, []);

  const setHeroPinned = useCallback((value: boolean) => {
    setHeroPinnedState(value);
    if (value) {
      document.body.setAttribute("data-hero-pinned", "true");
    } else {
      document.body.removeAttribute("data-hero-pinned");
    }
  }, []);

  const resetHeroToTop = useCallback(() => {
    setHandoffCompleteState(false);
    setHeroPinnedState(true);
    document.body.setAttribute("data-hero-pinned", "true");
  }, []);

  // Expose to scrollPageToTop without React coupling in call sites
  useEffect(() => {
    setHeroTopReset(resetHeroToTop);
    return () => setHeroTopReset(null);
  }, [resetHeroToTop]);

  // Leaving home — clear cinematic pin state so it cannot leak into other pages
  useEffect(() => {
    if (pathname === "/") return;
    setHandoffCompleteState(true);
    setHeroPinnedState(false);
    document.body.removeAttribute("data-hero-pinned");
  }, [pathname]);

  const value = useMemo(
    () => ({
      handoffComplete,
      heroPinned,
      setHandoffComplete,
      setHeroPinned,
      resetHeroToTop,
    }),
    [
      handoffComplete,
      heroPinned,
      setHandoffComplete,
      setHeroPinned,
      resetHeroToTop,
    ]
  );

  return (
    <HeroHandoffContext.Provider value={value}>
      {children}
    </HeroHandoffContext.Provider>
  );
}

export function useHeroHandoff(): HeroHandoffContextValue {
  const context = useContext(HeroHandoffContext);
  if (!context) {
    return {
      handoffComplete: true,
      heroPinned: false,
      setHandoffComplete: () => undefined,
      setHeroPinned: () => undefined,
      resetHeroToTop: () => undefined,
    };
  }
  return context;
}
