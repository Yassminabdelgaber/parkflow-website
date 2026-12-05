import { useEffect, useState } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function queryMatches(query) {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia(query).matches;
}

/**
 * Tracks the user's `prefers-reduced-motion` preference without cascading renders.
 */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(() => queryMatches(REDUCED_MOTION_QUERY));

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia(REDUCED_MOTION_QUERY);
    const onChange = (event) => setReduced(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

/**
 * Lightweight pointer-follow spotlight updater for `.ng-spotlight` surfaces.
 * Updates `--mx` and `--my` CSS custom properties directly on the hovered element.
 */
export function createSpotlightHandlers() {
  let rafId = 0;

  const onMouseMove = (event) => {
    if (queryMatches(REDUCED_MOTION_QUERY) || !queryMatches(FINE_POINTER_QUERY)) {
      return;
    }
    const target = event.currentTarget;
    const clientX = event.clientX;
    const clientY = event.clientY;

    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(() => {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      target.style.setProperty("--mx", `${(clientX - rect.left).toFixed(1)}px`);
      target.style.setProperty("--my", `${(clientY - rect.top).toFixed(1)}px`);
    });
  };

  const onMouseLeave = (event) => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    event.currentTarget.style.removeProperty("--mx");
    event.currentTarget.style.removeProperty("--my");
  };

  return { onMouseMove, onMouseLeave };
}

/**
 * Scroll-linked `--parallax-y` updater for `.ng-parallax-layer` elements.
 */
export function useParallaxLayer(ref, intensity = 24) {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref?.current;
    if (!el || reduced) return undefined;

    let ticking = false;
    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, progress));
      el.style.setProperty("--parallax-y", `${(clamped * intensity).toFixed(1)}px`);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      el.style.removeProperty("--parallax-y");
    };
  }, [ref, intensity, reduced]);
}
