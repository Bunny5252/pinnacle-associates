type LenisScrollOptions = {
  immediate?: boolean;
  duration?: number;
  force?: boolean;
  lock?: boolean;
  onComplete?: () => void;
};

type LenisController = {
  stop: () => void;
  start: () => void;
  scrollTo: (
    target: number | string | HTMLElement,
    options?: LenisScrollOptions
  ) => void;
  resize?: () => void;
  /** Internal animated position — present on Lenis instances */
  animatedScroll?: number;
  targetScroll?: number;
  velocity?: number;
};

let lenisInstance: LenisController | null = null;
let lockCount = 0;
let heroTopReset: (() => void) | null = null;

export function setLenisInstance(instance: LenisController | null) {
  lenisInstance = instance;
}

/** Register a callback to put the home hero back into its “at top” state. */
export function setHeroTopReset(fn: (() => void) | null) {
  heroTopReset = fn;
}

/** Nestable lock — stops Lenis so body overflow:hidden cannot desync smooth scroll. */
export function lockPageScroll() {
  lockCount += 1;
  document.body.style.overflow = "hidden";
  lenisInstance?.stop();
}

export function unlockPageScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.body.style.overflow = "";
    lenisInstance?.start();
  }
}

/** Route transitions must never leave a leaked menu/lightbox lock. */
export function forceUnlockPageScroll() {
  lockCount = 0;
  document.documentElement.style.overflow = "";
  document.body.style.overflow = "";
  document.body.style.height = "";
  document.body.style.position = "";
  document.body.style.paddingRight = "";
  document.body.style.top = "";
  lenisInstance?.start();
}

/**
 * Full recovery after client navigations — unlock, restart Lenis, and
 * remeasure so sticky/hero height changes cannot leave wheel scroll dead.
 */
export function recoverPageScroll() {
  forceUnlockPageScroll();
  lenisInstance?.resize?.();
  lenisInstance?.start();
}

function nativeScrollToTop() {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/**
 * Hard jump to top — kills Lenis inertia so a logo click mid-page cannot
 * leave residual velocity that scrolls you back into the middle.
 */
export function scrollPageToTop(options?: {
  immediate?: boolean;
  duration?: number;
  resetHero?: boolean;
}) {
  const immediate = options?.immediate ?? true;
  const duration = options?.duration ?? 1.2;
  const resetHero = options?.resetHero ?? true;

  if (lenisInstance) {
    if (immediate) {
      // Freeze any in-flight wheel/touch smoothing, then snap
      lenisInstance.stop();
      lenisInstance.scrollTo(0, { immediate: true, force: true });
      // Keep native in lockstep (Lenis may write asynchronously on some frames)
      nativeScrollToTop();
      if (lockCount === 0) {
        lenisInstance.start();
      }
    } else {
      lenisInstance.scrollTo(0, { immediate: false, force: true, duration });
    }
  } else if (immediate) {
    nativeScrollToTop();
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }

  if (immediate) {
    // Two more frames — layout/Lenis often re-apply the previous offset once
    requestAnimationFrame(() => {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { immediate: true, force: true });
        if (lockCount === 0) lenisInstance.start();
      }
      nativeScrollToTop();
      requestAnimationFrame(() => {
        if (lenisInstance) {
          lenisInstance.scrollTo(0, { immediate: true, force: true });
          if (lockCount === 0) {
            lenisInstance.start();
            lenisInstance.resize?.();
          }
        }
        nativeScrollToTop();
      });
    });
  }

  if (resetHero) {
    heroTopReset?.();
  }
}
