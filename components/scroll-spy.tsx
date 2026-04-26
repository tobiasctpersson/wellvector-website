"use client";

import { useEffect } from "react";

export default function ScrollSpy() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".nav");
    const links = Array.from(
      document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]'),
    );
    if (!header || links.length === 0) return;

    const items = links
      .map((link) => {
        const section = document.querySelector(link.getAttribute("href") || "");
        return section ? { link, section: section as HTMLElement } : null;
      })
      .filter((x): x is { link: HTMLAnchorElement; section: HTMLElement } => Boolean(x));
    if (items.length === 0) return;

    const setActive = (active: HTMLAnchorElement | null) => {
      links.forEach((link) => {
        const isActive = link === active;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      });
    };

    const update = () => {
      const probeY = window.scrollY + header.offsetHeight + 56;
      let active: HTMLAnchorElement | null = null;
      for (const item of items) {
        const top = item.section.offsetTop;
        const bottom = top + item.section.offsetHeight;
        if (probeY >= top && probeY < bottom) active = item.link;
      }
      setActive(active);
    };

    let ticking = false;
    const request = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    };

    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    update();

    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return null;
}
