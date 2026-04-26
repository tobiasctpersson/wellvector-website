export default function Nav() {
  return (
    <header className="nav">
      <a className="brand" href="#top" aria-label="Wellvector home">
        <span className="brand-mark" aria-hidden="true">
          <svg
            viewBox="0 0 64 64"
            width="32"
            height="32"
            role="img"
            aria-label="Wellvector W mark"
          >
            <rect x="0" y="0" width="64" height="64" rx="14" fill="#E8E4DB" />
            <text
              x="32"
              y="46"
              textAnchor="middle"
              fontFamily="Playfair Display, serif"
              fontWeight="700"
              fontSize="40"
              fill="#171718"
            >
              W
            </text>
          </svg>
        </span>
        <span className="brand-word">Wellvector</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        <a href="#mission">Mission</a>
        <a href="#platform">Platform</a>
        <a href="#products">Products</a>
        <a href="#capabilities">Capabilities</a>
        <a href="#regions">Regions</a>
        <a href="#team">Team</a>
      </nav>

      <div className="nav-cta">
        <a className="link-quiet" href="#contact">
          Sign in
        </a>
        <a className="btn btn-primary" href="#contact">
          Request demo <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  );
}
