"use client";

import { useEffect } from "react";

const CASCADE_SELECTORS = [
  ".section-label",
  ".display",
  "h1",
  "h2",
  "h3",
  ".lead",
  "p.lead",
  ".step",
  ".cap-card",
  ".region",
  ".stat",
  ".val",
  ".legacy-card",
  ".quote-band",
  ".profile-card",
  ".platform-grid",
  ".platform-orbit",
  ".stage-detail",
  ".stage-rail",
  ".platform-metrics",
];

function injectSectionBeam(host: HTMLElement) {
  if (host.querySelector(":scope > .well-seam")) return;

  host.classList.add("has-well-seam");

  const seam = document.createElement("div");
  seam.className = "well-seam";
  seam.setAttribute("aria-hidden", "true");

  // Make sure the host can position the seam absolutely.
  const cs = window.getComputedStyle(host);
  if (cs.position === "static") {
    host.style.position = "relative";
  }

  host.insertBefore(seam, host.firstChild);
}

export default function RevealOnScroll() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pageFooter = document.querySelector<HTMLElement>("footer.footer");

    // Seams mark real page section boundaries only. Skip the hero top edge,
    // short strips, and the page footer; nested semantic footers inside
    // cards/quotes are not page sections and must not participate in the
    // depth sequence.
    const seamHosts = [
      ...Array.from(document.querySelectorAll<HTMLElement>("section")).filter(
        (host) => host.id !== "top" && !host.classList.contains("marquee")
      ),
    ];
    seamHosts.forEach((host) => {
      injectSectionBeam(host);
    });

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section")
    );

    // Tag sections; pre-mark already-visible ones so there is no flash.
    const initialViewport = window.innerHeight;
    sections.forEach((section) => {
      section.setAttribute("data-reveal", "");
      const rect = section.getBoundingClientRect();
      if (rect.top < initialViewport * 0.85) {
        section.setAttribute("data-in-view", "true");
        section.setAttribute("data-reveal-immediate", "true");
      }
    });

    // Same treatment for the footer so its seam draws in on scroll-to-end.
    const footers = pageFooter ? [pageFooter] : [];
    footers.forEach((footer) => {
      footer.setAttribute("data-reveal", "");
      const rect = footer.getBoundingClientRect();
      if (rect.top < initialViewport * 0.85) {
        footer.setAttribute("data-in-view", "true");
        footer.setAttribute("data-reveal-immediate", "true");
      }
    });

    // Tag cascade children with stagger index (DOM order within section).
    const childSelector = CASCADE_SELECTORS.join(",");
    sections.forEach((section) => {
      const matches = Array.from(
        section.querySelectorAll<HTMLElement>(childSelector)
      );
      const seen = new Set<HTMLElement>();
      const ordered = matches.filter((el) => {
        if (seen.has(el)) return false;
        seen.add(el);
        return true;
      });
      ordered.forEach((el, i) => {
        el.setAttribute("data-reveal-child", "");
        el.style.setProperty("--stagger-i", String(i));
      });
    });

    // Entry observer
    const entryObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            (e.target as HTMLElement).setAttribute("data-in-view", "true");
            entryObserver.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );
    [...sections, ...footers].forEach((s) => {
      if (s.getAttribute("data-in-view") !== "true") {
        entryObserver.observe(s);
      }
    });

    // Section tint: which section is most-centered drives body[data-section]
    const tintObserver = new IntersectionObserver(
      (entries) => {
        let bestId: string | null = null;
        let bestRatio = 0;
        sections.forEach((s) => {
          const r = s.getBoundingClientRect();
          const vh = window.innerHeight;
          const visible = Math.max(
            0,
            Math.min(r.bottom, vh) - Math.max(r.top, 0)
          );
          const ratio = visible / vh;
          if (ratio > bestRatio && s.id) {
            bestRatio = ratio;
            bestId = s.id;
          }
        });
        void entries;
        if (bestId && bestRatio > 0.35) {
          document.body.setAttribute("data-section", bestId);
        }
      },
      { threshold: [0, 0.35, 0.5, 0.75, 1] }
    );
    sections.forEach((s) => tintObserver.observe(s));

    // Hero exit progression — drive --scroll-out on #mission
    const mission = document.getElementById("mission");
    let raf = 0;
    const updateScrollOut = () => {
      raf = 0;
      if (!mission) return;
      const rect = mission.getBoundingClientRect();
      const h = rect.height || 1;
      const progress = Math.min(1, Math.max(0, -rect.top / (h * 0.85)));
      mission.style.setProperty("--scroll-out", progress.toFixed(3));
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(updateScrollOut);
    };
    if (!reduce) {
      window.addEventListener("scroll", onScroll, { passive: true });
      updateScrollOut();
    }

    return () => {
      entryObserver.disconnect();
      tintObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
