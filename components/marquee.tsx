const NAMES = [
  "NORDSEA ENERGI",
  "EKOFISK CONSORTIUM",
  "ARAMCO RESEARCH",
  "NPD ARCHIVE",
  "ADNOC OFFSHORE",
  "STAVANGER POLYTECHNIC",
  "QATAR PETROLEUM HERITAGE",
  "BERGEN GEOSCIENCE",
];

function MarqueeSet({ ariaHidden = false }: { ariaHidden?: boolean }) {
  const props = ariaHidden ? { "aria-hidden": true as const } : {};
  return (
    <div className="marquee-set" {...props}>
      {NAMES.flatMap((name, i) => [
        <span key={`n${i}`}>{name}</span>,
        <span key={`s${i}`}>·</span>,
      ])}
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      className="marquee"
      aria-label="Trusted across the petroleum industry"
    >
      <div className="marquee-label">
        Trusted by operators, regulators, and research institutes
      </div>
      <div className="marquee-track">
        <MarqueeSet />
        <MarqueeSet ariaHidden />
      </div>
    </section>
  );
}
