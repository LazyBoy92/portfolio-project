"use client";

import { useEffect, useRef } from "react";

const useAnimation = (
  inClass: string,
  outClass?: string,
  options: IntersectionObserverInit = { threshold: 0.2 }
) => {
  const elementRef = useRef<HTMLElement | null>(null);

  // Ambil threshold saja supaya dependency stabil
  const threshold = options.threshold ?? 0.2;

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Set initial state (outClass) tanpa glitch
    if (outClass) {
      requestAnimationFrame(() => {
        el.classList.add(outClass);
      });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.remove(outClass ?? "");
            el.classList.add(inClass);
          } else {
            if (outClass) {
              el.classList.remove(inClass);
              setTimeout(() => el.classList.add(outClass), 80);
            }
          }
        });
      },
      { threshold }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, [inClass, outClass, threshold]); // ⬅ FIXED (selalu 3 dependency)

  return elementRef;
};

export default useAnimation;
