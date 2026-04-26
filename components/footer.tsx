export default function Footer() {
  return (
    <footer className="footer">
      <div className="rule" />
      <div className="footer-grid">
        <div className="foot-col foot-brand">
          <a className="brand brand-foot" href="#top">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="40" height="40">
                <rect width="64" height="64" rx="14" fill="#E8E4DB" />
                <text
                  x="32"
                  y="46"
                  textAnchor="middle"
                  fontFamily="Playfair Display,serif"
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
          <p className="foot-tag">
            <em>The future of finding the past.</em>
          </p>
        </div>
        <div className="foot-col">
          <div className="foot-h">Platform</div>
          <a href="#platform">Aurora</a>
          <a href="#capabilities">Capabilities</a>
          <a href="#">Integrations</a>
          <a href="#">Security</a>
        </div>
        <div className="foot-col">
          <div className="foot-h">Company</div>
          <a href="#team">About</a>
          <a href="#regions">Regions</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
        </div>
        <div className="foot-col">
          <div className="foot-h">Contact</div>
          <a href="mailto:hello@wellvector.com">hello@wellvector.com</a>
          <a href="#">Stavanger, NO</a>
          <a href="#">Abu Dhabi, AE</a>
        </div>
      </div>
      <div className="foot-base">
        <span>© 2026 Wellvector AS</span>
        <span>v2.0 · April 2026</span>
        <span>All rights reserved.</span>
      </div>
    </footer>
  );
}
