export default function Capabilities() {
  return (
    <section id="capabilities" className="capabilities">
      <div className="rule" />
      <div className="cap-head">
        <div className="section-label">Capabilities</div>
        <h2 className="display">
          Built for the people who actually<br />read the well logs.
        </h2>
      </div>

      <div className="cap-grid">
        <article className="cap-card cap-wide">
          <div className="cap-card-grid" aria-hidden="true" />
          <header>
            <span className="cap-pill">Reservoir intelligence</span>
            <h3>Production decline, reconstructed.</h3>
            <p>
              Rebuild a 30-year production curve in minutes — even when the
              only source is a stack of 1980s monthly allocation reports.
            </p>
          </header>

          <div className="chart" aria-hidden="true">
            <svg
              viewBox="0 0 600 200"
              preserveAspectRatio="none"
              width="100%"
              height="200"
            >
              <defs>
                <linearGradient id="gFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D9488" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0D9488" stopOpacity="0" />
                </linearGradient>
                <pattern
                  id="gGrid"
                  width="50"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M50 0 L0 0 0 40"
                    fill="none"
                    stroke="#2A2B2C"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="600" height="200" fill="url(#gGrid)" />
              <path
                d="M0,40 C80,55 140,80 220,95 C300,110 360,120 420,140 C480,160 540,168 600,172"
                fill="none"
                stroke="#5EEAD4"
                strokeWidth="2"
              />
              <path
                d="M0,40 C80,55 140,80 220,95 C300,110 360,120 420,140 C480,160 540,168 600,172 L600,200 L0,200 Z"
                fill="url(#gFill)"
              />
              <path
                d="M0,80 C80,95 140,118 220,128 C300,138 360,150 420,165 C480,178 540,184 600,188"
                fill="none"
                stroke="#9B9D9F"
                strokeDasharray="3 4"
                strokeWidth="1.2"
              />
              <g
                fontFamily="JetBrains Mono, monospace"
                fontSize="9"
                fill="#7B7C7E"
              >
                <text x="6" y="14">PROD bbl/d</text>
                <text x="6" y="195">&apos;71</text>
                <text x="150" y="195">&apos;80</text>
                <text x="290" y="195">&apos;90</text>
                <text x="430" y="195">&apos;00</text>
                <text x="565" y="195">&apos;12</text>
              </g>
            </svg>
          </div>

          <footer className="cap-foot">
            <span className="kv-mono"><span>FIELD</span><span>EKOFISK 2/4-B</span></span>
            <span className="kv-mono"><span>POINTS</span><span>14,892</span></span>
            <span className="kv-mono"><span>CONFIDENCE</span><span className="status-ok">94%</span></span>
          </footer>
        </article>

        <article className="cap-card">
          <header>
            <span className="cap-pill">Lithology graph</span>
            <h3>Stratigraphy on demand.</h3>
            <p>Lithology columns parsed and aligned across operators and decades.</p>
          </header>
          <div className="lith" aria-hidden="true">
            {([
              ["Sand", "#E8E4DB", "18%"],
              ["Shale", "#56585A", "24%"],
              ["Limestone", "#B8BABB", "14%"],
              ["Chalk", "#D4D5D6", "22%"],
              ["Salt", "#0D9488", "8%"],
              ["Basement", "#2A2B2C", "14%"],
            ] as const).map(([label, c, h]) => (
              <div
                key={label}
                className="lith-bar"
                data-label={label}
                style={{ ["--c" as never]: c, ["--h" as never]: h }}
              />
            ))}
          </div>
          <footer className="cap-foot">
            <span className="kv-mono"><span>DEPTH</span><span>0 → 4,128m</span></span>
            <span className="kv-mono"><span>WELL</span><span>NCS-2847-A</span></span>
          </footer>
        </article>

        <article className="cap-card">
          <header>
            <span className="cap-pill">Source-grounded</span>
            <h3>Every answer cites a page.</h3>
            <p>
              Aurora never makes up a number. Every figure links back to the
              scan, page, and field signature it came from.
            </p>
          </header>
          <div className="cite-list">
            {[
              ["WELL_REPORT_1971_ECO_2-4B.pdf", "p. 14"],
              ["FIELD_LOG_1973_NPD_VOL3.pdf", "p. 207"],
              ["MUD_WEIGHT_MEMO_NORDSEA.tif", "p. 2"],
              ["ALLOC_REPORT_1985_Q3.pdf", "p. 41"],
            ].map(([file, page]) => (
              <div key={file} className="cite">
                <span>{file}</span>
                <span className="muted">{page}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="cap-card cap-wide">
          <header>
            <span className="cap-pill">Operator console</span>
            <h3>The query, the source, the answer — in one pane.</h3>
            <p>
              Drop a question in plain English, in Norwegian, or in Arabic.
              Aurora returns a structured answer with the original 1970s
              document open beside it.
            </p>
          </header>
          <div className="console" aria-hidden="true">
            <div className="con-row con-row-q">
              <span className="con-prompt">›</span>
              <span>
                What was the average mud weight on Ekofisk wells drilled before
                1980?
              </span>
            </div>
            <div className="con-row con-row-a">
              <div className="con-line">
                <span className="muted">aurora /</span> 1.42s · 14 sources
              </div>
              <div className="con-answer">
                <span className="con-num">1.62</span>
                <span className="con-unit">SG (specific gravity)</span>
                <span className="con-delta">±0.04 across 47 wells</span>
              </div>
              <div className="con-cites">
                <span>NPD_VOL3</span>
                <span>ECO_2-4B</span>
                <span>NORDSEA_71</span>
                <span>+11 more</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
