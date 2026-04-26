"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Archive,
  Layers,
  Brain,
  Send,
  Shield,
  ArrowRight,
  Pause,
  Play,
} from "lucide-react";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";

type Stage = {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
  bullets: string[];
  metric: { label: string; value: string };
};

const STAGES: Stage[] = [
  {
    id: 1,
    title: "Ingest",
    date: "Stage 01",
    content:
      "Decades of paper logs, microfiche, scanned PDFs, and field memos — pulled from national archives, operator vaults, and partner consortiums.",
    category: "Ingest",
    icon: Archive,
    relatedIds: [2],
    status: "completed",
    energy: 100,
    bullets: [
      "NCS, ADNOC, Aramco archives",
      "Optical & handwritten OCR",
      "Provenance preserved",
    ],
    metric: { label: "Pages indexed", value: "12M+" },
  },
  {
    id: 2,
    title: "Reconstruct",
    date: "Stage 02",
    content:
      "Domain-tuned models extract well headers, depth tables, lithology, and mud weights — re-assembled into a structured, queryable graph with lineage on every datapoint.",
    category: "Reconstruct",
    icon: Layers,
    relatedIds: [1, 3],
    status: "completed",
    energy: 92,
    bullets: [
      "WITSML & LAS export",
      "Lineage on every datapoint",
      "Geologist-in-the-loop QA",
    ],
    metric: { label: "Extraction accuracy", value: "98.4%" },
  },
  {
    id: 3,
    title: "Reason",
    date: "Stage 03",
    content:
      "Aurora agents cross-reference fields, eras, and analogues — surfacing insights an engineer would otherwise need weeks of archive work to find.",
    category: "Reason",
    icon: Brain,
    relatedIds: [2, 4],
    status: "completed",
    energy: 88,
    bullets: [
      "Reservoir analogue search",
      "Anomaly & risk flags",
      "Source-grounded citations",
    ],
    metric: { label: "p95 query latency", value: "≤200ms" },
  },
  {
    id: 4,
    title: "Deliver",
    date: "Stage 04",
    content:
      "Results land where the work happens — Petrel, Techlog, Spotfire, or a plain Slack channel — with citations back to the original 1971 page scan.",
    category: "Deliver",
    icon: Send,
    relatedIds: [3, 5],
    status: "completed",
    energy: 95,
    bullets: [
      "API & SDK",
      "Native Petrel plugin",
      "Auditable export bundles",
    ],
    metric: { label: "Native integrations", value: "8" },
  },
  {
    id: 5,
    title: "Govern",
    date: "Stage 05",
    content:
      "Every query, model output, and export carries a tamper-evident audit trail — built for the regulators, JV partners, and security teams behind every NOC archive.",
    category: "Govern",
    icon: Shield,
    relatedIds: [4, 1],
    status: "completed",
    energy: 80,
    bullets: [
      "SOC 2 & ISO 27001",
      "Field-level access control",
      "Tamper-evident audit log",
    ],
    metric: { label: "Compliance posture", value: "SOC 2 II" },
  },
];

const PLATFORM_METRICS = [
  { value: "12M+", label: "Archive pages indexed" },
  { value: "98.4%", label: "Extraction accuracy" },
  { value: "≤200ms", label: "p95 query latency" },
  { value: "1971→2024", label: "Coverage span" },
];

const AUTO_CYCLE_MS = 4500;
const PAUSE_AFTER_INTERACTION_MS = 12000;

export default function Platform() {
  const [activeId, setActiveId] = useState<number | null>(STAGES[0].id);
  const [isPaused, setIsPaused] = useState(false);
  const pauseTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cycleIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const activeStage =
    STAGES.find((s) => s.id === activeId) ?? STAGES[0];

  const pauseAutoCycle = useCallback(() => {
    setIsPaused(true);
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    pauseTimeoutRef.current = setTimeout(() => {
      setIsPaused(false);
    }, PAUSE_AFTER_INTERACTION_MS);
  }, []);

  const advance = useCallback(
    (delta: 1 | -1) => {
      setActiveId((current) => {
        const idx = STAGES.findIndex((s) => s.id === current);
        const nextIdx =
          (idx + delta + STAGES.length) % STAGES.length;
        return STAGES[nextIdx].id;
      });
    },
    []
  );

  // Auto-cycle the active stage
  useEffect(() => {
    if (isPaused) return;
    cycleIntervalRef.current = setInterval(() => {
      setActiveId((current) => {
        const idx = STAGES.findIndex((s) => s.id === current);
        return STAGES[(idx + 1) % STAGES.length].id;
      });
    }, AUTO_CYCLE_MS);
    return () => {
      if (cycleIntervalRef.current) clearInterval(cycleIntervalRef.current);
    };
  }, [isPaused]);

  // Respect prefers-reduced-motion: stop auto-cycling
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) setIsPaused(true);
    const handler = (e: MediaQueryListEvent) => {
      if (e.matches) setIsPaused(true);
    };
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  // Keyboard nav when section is in view
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView =
        rect.top < window.innerHeight * 0.8 && rect.bottom > 200;
      if (!inView) return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        pauseAutoCycle();
        advance(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        pauseAutoCycle();
        advance(-1);
      } else if (e.key === "Escape") {
        setActiveId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, pauseAutoCycle]);

  const handleSelect = (id: number | null) => {
    pauseAutoCycle();
    setActiveId(id);
  };

  const togglePaused = () => {
    if (pauseTimeoutRef.current) clearTimeout(pauseTimeoutRef.current);
    setIsPaused((p) => !p);
  };

  const ActiveIcon = activeStage.icon;
  const activeIndex = STAGES.findIndex((s) => s.id === activeStage.id);

  return (
    <section id="platform" className="platform" ref={sectionRef}>
      <div className="rule" />
      <div className="platform-head">
        <div className="section-label">The Aurora platform</div>
        <h2 className="display">
          Transform decades of well files<br />
          into instant intelligence.
        </h2>
        <p className="lead lead-narrow">
          A five-stage pipeline that ingests scanned archives, reconstructs
          structured data, runs reservoir-aware reasoning, delivers answers in
          the language your engineers already speak, and governs every step
          with an auditable trail.
        </p>
      </div>

      <div className="pipeline-orbital">
        <div
          className="platform-grid"
          onMouseEnter={pauseAutoCycle}
        >
          <div className="platform-orbit">
            <RadialOrbitalTimeline
              timelineData={STAGES}
              activeId={activeId}
              onActiveChange={handleSelect}
              onPauseAutoCycle={pauseAutoCycle}
              hideDetails
            />
            <div className="platform-orbit-hint">
              <span className="kbd">←</span>
              <span className="kbd">→</span>
              <span>cycle stages</span>
            </div>
          </div>

          <div className="stage-detail" aria-live="polite">
            <div className="stage-detail-meta">
              <span className="stage-detail-num">
                {activeStage.date}
                <span className="stage-detail-num-of"> · {STAGES.length}</span>
              </span>
              <span className="stage-detail-status">
                <span className="dot" /> Active
              </span>
            </div>

            <div className="stage-detail-title-row">
              <div className="stage-detail-icon">
                <ActiveIcon size={18} />
              </div>
              <h3 className="stage-detail-title">{activeStage.title}</h3>
            </div>

            <p className="stage-detail-body">{activeStage.content}</p>

            <ul className="stage-detail-bullets">
              {activeStage.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            <div className="stage-detail-footer">
              <div className="stage-detail-metric">
                <span className="stage-detail-metric-value">
                  {activeStage.metric.value}
                </span>
                <span className="stage-detail-metric-label">
                  {activeStage.metric.label}
                </span>
              </div>
              <div className="stage-detail-related">
                <span className="stage-detail-related-label">
                  Connects to
                </span>
                <div className="stage-detail-related-row">
                  {activeStage.relatedIds.map((rid) => {
                    const r = STAGES.find((s) => s.id === rid);
                    if (!r) return null;
                    return (
                      <button
                        key={rid}
                        className="stage-related-pill"
                        onClick={() => handleSelect(rid)}
                      >
                        {r.title}
                        <ArrowRight size={11} />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="stage-rail" role="tablist" aria-label="Platform stages">
          {STAGES.map((s, i) => {
            const isActive = s.id === activeId;
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={isActive}
                className={`stage-chip${isActive ? " is-active" : ""}`}
                onClick={() => handleSelect(s.id)}
              >
                <span className="stage-chip-num">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="stage-chip-icon">
                  <Icon size={14} />
                </span>
                <span className="stage-chip-title">{s.title}</span>
                <span
                  className="stage-chip-progress"
                  style={{
                    width: isActive && !isPaused ? "100%" : "0%",
                    transitionDuration:
                      isActive && !isPaused ? `${AUTO_CYCLE_MS}ms` : "300ms",
                  }}
                />
              </button>
            );
          })}
          <button
            type="button"
            className="stage-pause"
            onClick={togglePaused}
            aria-label={isPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
            title={isPaused ? "Resume auto-cycle" : "Pause auto-cycle"}
          >
            {isPaused ? <Play size={12} /> : <Pause size={12} />}
            <span>{isPaused ? "PLAY" : "AUTO"}</span>
          </button>
        </div>

        <div className="platform-metrics">
          {PLATFORM_METRICS.map((m) => (
            <div className="platform-metric" key={m.label}>
              <span className="platform-metric-value">{m.value}</span>
              <span className="platform-metric-label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
