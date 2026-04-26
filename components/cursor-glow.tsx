"use client";

import { useEffect, useRef } from "react";

export default function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fineHover || reduced) return;

    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;

    let targetX = 0,
      targetY = 0,
      curX = 0,
      curY = 0;
    let active = false;
    let raf = 0;

    const activate = () => {
      if (active) return;
      active = true;
      el.classList.add("is-active");
    };
    const deactivate = () => {
      active = false;
      el.classList.remove("is-active");
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      activate();
    };

    const tick = () => {
      curX += (targetX - curX) * 0.2;
      curY += (targetY - curY) * 0.2;
      root.style.setProperty("--mx", `${curX.toFixed(1)}px`);
      root.style.setProperty("--my", `${curY.toFixed(1)}px`);
      raf = requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", deactivate);
    window.addEventListener("blur", deactivate);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", deactivate);
      window.removeEventListener("blur", deactivate);
    };
  }, []);

  return <div ref={ref} className="cursor-glow" aria-hidden="true" />;
}
