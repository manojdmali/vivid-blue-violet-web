import { useEffect, useState } from "react";

/**
 * Returns the current window scroll offset (px). Lightweight, rAF-throttled.
 * Respects prefers-reduced-motion (returns 0).
 */
export function useParallax() {
  const [y, setY] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    let raf = 0;
    let latest = window.scrollY;
    const onScroll = () => {
      latest = window.scrollY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          setY(latest);
          raf = 0;
        });
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return y;
}
