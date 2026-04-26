"use client";

export default function Legacy() {
  return (
    <section id="legacy" className="legacy">
      <div className="rule" />
      <div className="legacy-grid">
        <div className="legacy-copy">
          <div className="section-label">Our mission</div>
          <h2 className="display">
            Honoring the legacy.<br />
            Powering the future.
          </h2>
          <p className="lead">
            Wellvector exists to rescue decades of lost petroleum data and
            transform it into instant, actionable intelligence. We believe the
            pioneering spirit of the oil industry deserves to be preserved —
            not hidden.
          </p>
          <p className="lead">
            Our platform, Aurora, bridges the gap between history and
            innovation — built for the geologists, reservoir engineers, and
            operators rebuilding the North Sea and the Arabian Gulf for a new
            century.
          </p>
          <blockquote className="pull-quote">
            <em>&quot;The future of finding the past.&quot;</em>
          </blockquote>
        </div>

        <aside className="legacy-card">
          <div className="legacy-card-grid" />
          <div className="legacy-card-header">
            <span className="lc-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="20" height="20">
                <rect width="32" height="32" rx="6" fill="#E8E4DB" />
                <text
                  x="16"
                  y="23"
                  textAnchor="middle"
                  fontFamily="Playfair Display,serif"
                  fontWeight="700"
                  fontSize="20"
                  fill="#171718"
                >
                  W
                </text>
              </svg>
            </span>
            <span className="lc-brand">Wellvector</span>
            <span className="lc-tag">Aurora</span>
          </div>
          <div className="legacy-card-title">
            <em>Ancient data,</em>
            <br />
            accessible again
            <br />
            in seconds.
          </div>
          <form
            className="lc-input"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              placeholder="Fetch me data from 1996…"
              aria-label="Demo prompt"
            />
            <button type="submit" aria-label="Send">
              <span>↑</span>
            </button>
          </form>
          <div className="lc-meta">
            <span className="kv-mono">
              <span>SOURCE</span>
              <span>NCS_ARCHIVE</span>
            </span>
            <span className="kv-mono">
              <span>LATENCY</span>
              <span>1.42s</span>
            </span>
          </div>
        </aside>
      </div>
    </section>
  );
}
