"use client";

import { useEffect, type RefObject } from "react";

/**
 * Lightweight, single-observer reveal for side-entering dish cards.
 * Zero heavy JS animation instances per item — ideal for mobile performance.
 */
export function useDishSlideReveal(
  containerRef: RefObject<HTMLElement | null>,
  dependencyKey?: string | number
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === "undefined") return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>(".dish-slide"));
    if (!nodes.length) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    nodes.forEach((el) => {
      if (!el.classList.contains("is-in")) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [containerRef, dependencyKey]);
}
