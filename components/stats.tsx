const STATS = [
  { num: "2.4", unit: "PB", label: "Archive surface area indexed" },
  { num: "487k", unit: "", label: "Wells with restored metadata" },
  { num: "98.6", unit: "%", label: "Citation accuracy on Aurora answers" },
  { num: "14", unit: "d", label: "Median onboarding for a new archive" },
];

export default function Stats() {
  return (
    <section className="stats">
      <div className="rule" />
      <div className="stats-head">
        <div className="section-label">By the numbers</div>
        <h2 className="display">Twelve months of restoration.</h2>
      </div>
      <div className="stats-grid">
        {STATS.map((s) => (
          <div key={s.label} className="stat">
            <div className="stat-num">
              {s.num}
              {s.unit && <span className="unit">{s.unit}</span>}
            </div>
            <div className="stat-lbl">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
