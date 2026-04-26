const VALUES = [
  ["Integrity", "Every datapoint cites its source. No exceptions."],
  ["Curiosity", "We read the 1971 well report. And the one from '73. And the one from '85."],
  ["Innovation", "AI for the hardest, oldest, dirtiest data in industry."],
  ["Ambition", "Rebuilding the institutional memory of an entire industry."],
];

const PROFILES = [
  { role: "Chief Executive Officer", svg: (
    <>
      <circle cx="32" cy="18" r="8"></circle>
      <path d="M18 50c2.6-8 8.6-12 14-12s11.4 4 14 12"></path>
      <path d="M48 16l3 3 6-6"></path>
    </>
  )},
  { role: "Chief Technology Officer", svg: (
    <>
      <rect x="15" y="14" width="34" height="22" rx="4"></rect>
      <path d="M22 44h20"></path>
      <path d="M28 36v8"></path>
      <path d="M36 36v8"></path>
      <path d="M23 22h18"></path>
      <path d="M23 28h10"></path>
    </>
  )},
  { role: "Chief Product Officer", svg: (
    <>
      <path d="M18 24h28"></path>
      <path d="M18 32h28"></path>
      <path d="M18 40h20"></path>
      <path d="M46 18l-4 4"></path>
      <path d="M40 18l6 6"></path>
      <rect x="14" y="14" width="36" height="36" rx="8"></rect>
    </>
  )},
  { role: "Chief Operating Officer", svg: (
    <>
      <path d="M18 24h28"></path>
      <path d="M18 32h18"></path>
      <path d="M18 40h24"></path>
      <circle cx="46" cy="32" r="6"></circle>
      <path d="M46 22v4"></path>
      <path d="M46 38v4"></path>
    </>
  )},
  { role: "VP Data & AI", svg: (
    <>
      <path d="M18 42l8-10 8 6 12-16"></path>
      <path d="M18 22v20h28"></path>
      <circle cx="26" cy="32" r="2"></circle>
      <circle cx="34" cy="38" r="2"></circle>
      <circle cx="46" cy="22" r="2"></circle>
    </>
  )},
  { role: "VP Commercial & Partnerships", svg: (
    <>
      <path d="M18 42l10-16 9 10 9-16"></path>
      <path d="M42 20h8v8"></path>
      <path d="M30 46h20"></path>
      <path d="M18 46h6"></path>
    </>
  )},
];

export default function Team() {
  return (
    <section id="team" className="team">
      <div className="rule" />
      <div className="team-head">
        <div className="section-label">What we stand for</div>
        <h2 className="display">Four values. One discipline.</h2>
      </div>

      <div className="values">
        {VALUES.map(([k, d]) => (
          <div key={k} className="val">
            <span className="val-tick" />
            <span className="val-k">{k}</span>
            <span className="val-d">{d}</span>
          </div>
        ))}
      </div>

      <div className="quote-band">
        <div className="quote-mark" aria-hidden="true">&quot;</div>
        <blockquote>
          <p>
            <em>
              We honor the heroes who built this industry — and we hand their
              work back to the engineers building what comes next.
            </em>
          </p>
          <footer>— The Wellvector team · Stavanger / Abu Dhabi</footer>
        </blockquote>
      </div>

      <div className="profiles-wrap" aria-label="Leadership team">
        <div className="profiles-head">
          <div className="section-label">Leadership</div>
          <p className="profiles-note">
            Icon-based profiles for now. Names can be replaced once the final
            team list is confirmed.
          </p>
        </div>

        <div className="profiles-grid">
          {PROFILES.map((p) => (
            <article key={p.role} className="profile-card">
              <div className="profile-icon" aria-hidden="true">
                <svg
                  viewBox="0 0 64 64"
                  width="34"
                  height="34"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {p.svg}
                </svg>
              </div>
              <h3 className="profile-name">Name To Be Announced</h3>
              <p className="profile-role">{p.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
