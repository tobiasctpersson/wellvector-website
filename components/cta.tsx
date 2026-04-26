"use client";

export default function CTA() {
  return (
    <section id="contact" className="cta">
      <div className="cta-grid-bg" aria-hidden="true" />
      <div className="cta-inner">
        <div className="section-label">Get started</div>
        <h2 className="display">
          See your archive,<br />
          <em>instantly</em> queryable.
        </h2>
        <p className="lead lead-narrow">
          Bring us a sample of your well files — paper, scan, or LAS — and
          we&apos;ll return a working Aurora workspace inside two weeks.
        </p>

        <form className="cta-form" onSubmit={(e) => e.preventDefault()}>
          <label className="vh" htmlFor="cta-email">
            Work email
          </label>
          <input
            id="cta-email"
            type="email"
            placeholder="you@operator.com"
            required
          />
          <button type="submit" className="btn btn-primary btn-lg">
            Request demo <span aria-hidden="true">→</span>
          </button>
        </form>
        <p className="cta-fineprint">
          No spam. We reply within one business day, Stavanger time.
        </p>
      </div>
    </section>
  );
}
