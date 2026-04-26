"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);

  // Defensive autoplay
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
    const resume = () => v.play().catch(() => {});
    window.addEventListener("scroll", resume, { once: true, passive: true });
    window.addEventListener("click", resume, { once: true });
    return () => {
      window.removeEventListener("scroll", resume);
      window.removeEventListener("click", resume);
    };
  }, []);

  // Scrim parallax
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 600);
        if (scrimRef.current) {
          scrimRef.current.style.transform = `translateY(${y * 0.15}px)`;
        }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Headline character scanner
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = titleRef.current;
    if (!hero || reduce) return;

    const allChars: HTMLSpanElement[] = [];

    const wrapTextNode = (node: Text, parent: Node) => {
      const text = node.nodeValue || "";
      const frag = document.createDocumentFragment();
      for (const ch of text) {
        if (ch === " " || ch === "\n" || ch === "\t") {
          frag.appendChild(document.createTextNode(ch));
        } else {
          const span = document.createElement("span");
          span.className = "ht-char";
          span.textContent = ch;
          span.setAttribute("aria-hidden", "true");
          frag.appendChild(span);
          allChars.push(span);
        }
      }
      parent.replaceChild(frag, node);
    };

    const walk = (el: Node) => {
      const kids = Array.from(el.childNodes);
      for (const node of kids) {
        if (node.nodeType === Node.TEXT_NODE) {
          wrapTextNode(node as Text, el);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          walk(node);
        }
      }
    };

    walk(hero);

    const startDelay = 1100;
    const litDuration = 140;
    const stridePerChar = 55;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    const t0 = setTimeout(() => {
      allChars.forEach((span, i) => {
        const t = setTimeout(() => {
          span.classList.add("is-lit");
          const t2 = setTimeout(() => span.classList.remove("is-lit"), litDuration);
          timeouts.push(t2);
        }, i * stridePerChar);
        timeouts.push(t);
      });
    }, startDelay);
    timeouts.push(t0);

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <section id="top" className="hero">
      <div className="hero-video-wrap" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/images/Hero%20page.mp4" type="video/mp4" />
        </video>
        <div ref={scrimRef} className="hero-scrim" />
      </div>

      <div className="hero-inner">
        <div className="eyebrow hero-eyebrow">
          <span className="dot" />
          <span>v2.0 · Aurora platform live</span>
        </div>

        <h1
          ref={titleRef}
          className="hero-title"
          aria-label="Decades of well data, instantly."
        >
          Decades of well<br />data, <em>instantly.</em>
        </h1>

        <p className="hero-sub">
          Wellvector rescues forgotten petroleum archives — scanned reports,
          well logs, field memos from 1969 onward — and turns them into a
          queryable intelligence layer for the operators of today.
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary btn-lg" href="#contact">
            Book a demo <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn-ghost btn-lg" href="#platform">
            See the platform
          </a>
        </div>

        <div className="hero-meta" role="group" aria-label="Platform telemetry">
          <div className="meta-cell">
            <div className="meta-k">DATA INDEXED</div>
            <div className="meta-v">
              2.4<span className="unit">PB</span>
            </div>
          </div>
          <div className="meta-cell">
            <div className="meta-k">WELLS PARSED</div>
            <div className="meta-v">487,210</div>
          </div>
          <div className="meta-cell">
            <div className="meta-k">AVG. RETRIEVAL</div>
            <div className="meta-v">
              1.4<span className="unit">s</span>
            </div>
          </div>
          <div className="meta-cell">
            <div className="meta-k">REGIONS LIVE</div>
            <div className="meta-v">14</div>
          </div>
        </div>
      </div>

      <div className="hero-glass" aria-hidden="false">
        <div className="glass-card">
          <div className="glass-head">
            <span className="glass-pill">Aurora · live query</span>
            <span className="glass-time">v1.4.0 · March 16</span>
          </div>
          <div className="glass-body">
            <div className="glass-row">fetch_well_data(</div>
            <div className="glass-row">
              &nbsp;&nbsp;source: <span className="tk-s">&quot;ncs_archive&quot;</span>,
            </div>
            <div className="glass-row">
              &nbsp;&nbsp;year_range: <span className="tk-n">[1969, 1996]</span>,
            </div>
            <div className="glass-row">
              &nbsp;&nbsp;format: <span className="tk-s">&quot;pdf_scan&quot;</span>
            </div>
            <div className="glass-row">)</div>
          </div>
          <div className="glass-foot">
            <div className="kv">
              <span>WELL ID</span>
              <span>NCS-2847-A</span>
            </div>
            <div className="kv">
              <span>FIELD</span>
              <span>EKOFISK</span>
            </div>
            <div className="kv">
              <span>DRILLED</span>
              <span>1971-08-14</span>
            </div>
            <div className="kv">
              <span>DEPTH</span>
              <span>3,247 m</span>
            </div>
            <div className="kv">
              <span>STATUS</span>
              <span className="status-ok">RESTORED</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll-hint" aria-hidden="true">
        <span>SCROLL</span>
        <span className="scroll-line" />
      </div>
    </section>
  );
}
