"use client";

import { useEffect } from "react";

/**
 * A performance-optimized React hook that leverages the native Intersection Observer API
 * to trigger editorial entrance animations. It targets elements with the `.reveal-on-scroll`
 * class and appends the `.revealed` class when they cross into the viewport threshold.
 */
export function useScrollReveal() {
  useEffect(() => {
    // Gracefully exit if user prefers reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observerOptions: IntersectionObserverInit = {
      root: null, // viewport
      rootMargin: "0px 0px -8% 0px", // Trigger when 8% inside the viewport for smooth flow
      threshold: 0.05, // Trigger when 5% of the element is visible
    };

    const observerCallback = (
      entries: IntersectionObserverEntry[],
      observer: IntersectionObserver
    ) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          // Stop observing once revealed to save browser resources
          observer.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Select and observe all reveal candidates
    const targets = document.querySelectorAll(".reveal-on-scroll");
    targets.forEach((target) => observer.observe(target));

    // Cleanup observer on component unmount
    return () => {
      observer.disconnect();
    };
  }, []);
}
export default useScrollReveal;
