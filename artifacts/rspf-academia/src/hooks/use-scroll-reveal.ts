import { useEffect, useRef } from "react";

const TARGETS = [
  ".m-home-section-heading", ".m-home-service-card", ".m-home-program-card", ".m-home-affiliation-head",
  ".m-home-journal-heading", ".m-home-pathway-intro", ".m-home-pathway-card", ".m-home-process-head",
  ".m-home-process-list > li", ".m-home-resource-panel", ".m-home-faq-panel", ".m-home-final-panel",
].join(",");

/** Fades elements in once as they enter the viewport. Content stays visible if motion is off or unsupported. */
export function useScrollReveal<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || !enabled || !("IntersectionObserver" in window) ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new Set<HTMLElement>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        (entry.target as HTMLElement).dataset.reveal = "in";
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    const collect = () => root.querySelectorAll<HTMLElement>(TARGETS).forEach((element) => {
      if (seen.has(element)) return;
      seen.add(element);
      const index = Array.prototype.indexOf.call(element.parentElement?.children ?? [], element);
      element.style.setProperty("--reveal-delay", `${Math.min(Math.max(index, 0), 4) * 80}ms`);
      element.dataset.reveal = "out";
      observer.observe(element);
    });

    collect();
    // Opportunity cards arrive after the API responds.
    const mutations = new MutationObserver(collect);
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
      seen.forEach((element) => delete element.dataset.reveal);
    };
  }, [enabled]);

  return ref;
}
