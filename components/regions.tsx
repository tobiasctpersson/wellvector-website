import { WorldMap } from "@/components/ui/map";

const OFFICE_MARKER_COLOR = "#042F2E";

const STAVANGER = {
  lat: 58.97,
  lng: 5.73,
  label: "Stavanger",
  showLabel: false,
};

const STOCKHOLM = {
  lat: 59.3293,
  lng: 18.0686,
  label: "Stockholm",
  markerColor: OFFICE_MARKER_COLOR,
  showLabel: false,
};

const OSLO = {
  lat: 59.9139,
  lng: 10.7522,
  label: "Oslo",
  markerColor: OFFICE_MARKER_COLOR,
  showLabel: false,
};

const MAP_ANNOTATIONS = [
  {
    lat: 59.55,
    lng: 11.8,
    title: "Nordics",
    details: "Oslo · Stockholm · Stavanger",
    labelOffset: { dx: 22, dy: -52 },
  },
];

const MAP_DOTS = [
  // Primary deployments
  {
    start: STOCKHOLM,
    end: { lat: 24.45, lng: 54.37, label: "Abu Dhabi", labelOffset: { dx: 34, dy: -2 } },
  },
  {
    start: STOCKHOLM,
    end: { lat: 25.29, lng: 51.53, label: "Doha", labelOffset: { dx: -25, dy: 36 } },
  },
  {
    start: OSLO,
    end: STAVANGER,
  },
  // Pilots
  {
    start: OSLO,
    end: { lat: 57.15, lng: -2.10, label: "Aberdeen", labelOffset: { dx: 0, dy: 42 } },
  },
  {
    start: OSLO,
    end: { lat: 29.76, lng: -95.37, label: "Houston", labelOffset: { dx: 0, dy: 0 } },
  },
  {
    start: STOCKHOLM,
    end: { lat: -22.91, lng: -43.17, label: "Rio", labelOffset: { dx: 0, dy: 0 } },
  },
];

const REGIONS = [
  {
    cls: "region-no",
    tag: "PRIMARY · NCS",
    title: "North Sea",
    body:
      "Primary market coverage across the Norwegian Continental Shelf. Direct integrations with the Norwegian Petroleum Directorate and the major operators of the NCS — from Ekofisk to Johan Sverdrup.",
    stats: [
      ["FIELDS", "128"],
      ["OPERATORS", "11"],
      ["EARLIEST RECORD", "1969"],
    ],
  },
  {
    cls: "region-me",
    tag: "PRIMARY · MENA",
    title: "Middle East",
    body:
      "Active deployments across the UAE, Saudi Arabia, and Qatar. We work with national operators to digitize archival logs from the foundational fields of the Arabian Gulf.",
    stats: [
      ["FIELDS", "94"],
      ["OPERATORS", "7"],
      ["EARLIEST RECORD", "1958"],
    ],
  },
  {
    cls: "region-na",
    tag: "EXPANDING · NAM",
    title: "North America",
    body:
      "Pilots underway across Houston-led Gulf of Mexico operations and legacy North American archives. If you have a forty-year archive of wells, we can read it.",
    stats: [
      ["PILOTS", "3"],
      ["BASINS", "2"],
      ["STATUS", "2026 · Q3"],
    ],
  },
];

export default function Regions() {
  return (
    <section id="regions" className="regions">
      <div className="rule" />
      <div className="regions-head">
        <div className="section-label">Where we operate</div>
        <h2 className="display">
          From the North Sea<br />to the Arabian Gulf.
        </h2>
        <p className="lead lead-narrow">
          Wellvector is built for the two regions that wrote the modern history
          of offshore drilling — and that are now writing its next chapter.
        </p>
      </div>

      <div className="region-map-wrap">
        <div className="region-map-frame">
          <div className="region-map-meta">
            <span className="kv-mono">
              <span>OFFICES</span>
              <span>OSLO · STOCKHOLM</span>
            </span>
            <span className="kv-mono">
              <span>ROUTES</span>
              <span>{MAP_DOTS.length} ACTIVE</span>
            </span>
            <span className="kv-mono">
              <span>UPDATED</span>
              <span>2026-04 · LIVE</span>
            </span>
          </div>
          <WorldMap
            dots={MAP_DOTS}
            annotations={MAP_ANNOTATIONS}
            lineColor="#2DD4BF"
            showLabels
            animationDuration={2}
            loop
          />
          <div className="region-map-legend">
            <span className="rml-dot rml-dot-hq" />
            <span>HQ / offices: Stockholm &amp; Oslo</span>
            <span className="rml-sep">·</span>
            <span className="rml-dot rml-dot-market" />
            <span>Primary markets incl. Stavanger</span>
          </div>
        </div>
      </div>

      <div className="region-grid">
        {REGIONS.map((r) => (
          <article key={r.title} className={`region ${r.cls}`}>
            <div className="region-visual" aria-hidden="true" />
            <div className="region-content">
              <div className="region-tag">{r.tag}</div>
              <h3 className="region-title">{r.title}</h3>
              <p>{r.body}</p>
              <div className="region-stats">
                {r.stats.map(([k, v]) => (
                  <div key={k}>
                    <span className="rs-k">{k}</span>
                    <span className="rs-v">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
