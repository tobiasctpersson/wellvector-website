"use client";

import { useState, type ReactNode } from "react";

type Plan = "individual" | "enterprise";

type Product = {
  flagship?: boolean;
  name: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
  ctaHref: string;
  ctaIndividual: string;
  ctaEnterprise: string;
  ctaVariant?: "primary" | "ghost";
  individualPrice: string;
  individualPer: string;
  individualNote: string;
  enterpriseNote: string;
  individualFeatures: string[];
  enterpriseFeatures: string[];
};

const PRODUCTS: Product[] = [
  {
    flagship: true,
    name: "Aurora",
    subtitle: "Archive intelligence platform",
    description:
      "Convert decades of scanned well files, logs, maps, and field memos into a searchable operational intelligence layer.",
    icon: (
      <svg
        viewBox="0 0 64 64"
        width="44"
        height="44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 6 L50 58 L14 58 Z" />
        <path d="M32 6 L32 58" />
        <path d="M22 30 L42 30" />
        <path d="M20 38 L44 38" />
        <path d="M18 46 L46 46" />
        <path d="M26 20 L38 20" />
        <path d="M8 58 L56 58" />
        <path d="M12 58 L12 62 M52 58 L52 62" strokeOpacity=".6" />
        <circle cx="32" cy="14" r="1.6" fill="currentColor" stroke="none" className="ic-accent" />
      </svg>
    ),
    ctaHref: "#contact",
    ctaIndividual: "Request Aurora demo",
    ctaEnterprise: "Talk to sales",
    ctaVariant: "primary",
    individualPrice: "€790",
    individualPer: "/ month",
    individualNote: "Billed annually · single workspace",
    enterpriseNote: "For teams, operators, and multi-asset deployments",
    individualFeatures: [
      "OCR and extraction for legacy petroleum archives",
      "Semantic search across wells, fields, and operators",
      "Source-linked answers with document traceability",
      "Built for historical reports from 1969 onward",
    ],
    enterpriseFeatures: [
      "Multi-user workspaces with role-based access",
      "SSO (SAML / OIDC) and audit logging",
      "Private deployment — VPC, on-prem, or sovereign cloud",
      "Custom integrations and white-glove onboarding",
    ],
  },
  {
    name: "DDR",
    subtitle: "Structured drilling report automation",
    description:
      "Turn daily drilling reports into clean, standardized, queryable data for faster operational review.",
    icon: (
      <svg
        viewBox="0 0 64 64"
        width="44"
        height="44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 14 L32 4 L46 14" />
        <path d="M32 4 L32 30" />
        <path d="M22 22 L42 22" />
        <rect x="16" y="30" width="32" height="14" />
        <path d="M16 36 L48 36" strokeOpacity=".5" />
        <path d="M20 44 L18 56 M28 44 L28 56 M36 44 L36 56 M44 44 L46 56" />
        <path d="M4 58 Q12 54 20 58 T36 58 T52 58 T60 58" />
        <path d="M4 62 Q12 58 20 62 T36 62 T52 62 T60 62" strokeOpacity=".5" />
        <circle cx="32" cy="8" r="1.4" fill="currentColor" stroke="none" className="ic-accent" />
      </svg>
    ),
    ctaHref: "#contact",
    ctaIndividual: "Explore DDR",
    ctaEnterprise: "Request enterprise demo",
    ctaVariant: "ghost",
    individualPrice: "€490",
    individualPer: "/ month",
    individualNote: "Billed annually · per asset",
    enterpriseNote: "For teams, operators, and multi-asset deployments",
    individualFeatures: [
      "Extract activity, depth, NPT, mud, casing, and event data",
      "Normalize reports across assets and contractors",
      "Daily summaries and exception flags",
      "Export-ready structured datasets",
    ],
    enterpriseFeatures: [
      "Multi-user workspaces for drilling and ops teams",
      "SSO and granular access controls",
      "Private deployment options",
      "Custom integrations with Petrel, OFM, and in-house tools",
    ],
  },
  {
    name: "Oil & Gas Chatbot",
    subtitle: "Domain-specific AI assistant",
    description:
      "Ask technical, operational, and archive-related questions through a secure assistant trained around oil and gas workflows.",
    icon: (
      <svg
        viewBox="0 0 64 64"
        width="44"
        height="44"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M28 26 L28 58 L36 58 L36 26" />
        <path d="M26 26 L38 26" />
        <path d="M22 58 L42 58" />
        <path d="M20 62 L44 62" strokeOpacity=".5" />
        <path d="M28 38 L36 38 M28 48 L36 48" strokeOpacity=".5" />
        <path
          className="ic-accent"
          d="M32 24 C28 20 30 16 30 12 C32 15 34 14 34 10 C36 14 38 16 36 20 C38 18 38 22 32 24 Z"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.3"
        />
      </svg>
    ),
    ctaHref: "#contact",
    ctaIndividual: "Try the chatbot",
    ctaEnterprise: "Talk to sales",
    ctaVariant: "ghost",
    individualPrice: "€290",
    individualPer: "/ month",
    individualNote: "Billed annually · per seat",
    enterpriseNote: "For teams, operators, and multi-asset deployments",
    individualFeatures: [
      "Natural-language queries over uploaded documents",
      "Oilfield terminology-aware responses",
      "Citations back to source material",
      "Configurable access controls and workspaces",
    ],
    enterpriseFeatures: [
      "Multi-user workspaces with team-level knowledge",
      "SSO, audit logging, and data residency controls",
      "Private deployment with isolated model context",
      "Custom connectors for internal systems",
    ],
  },
];

export default function Products() {
  const [plan, setPlan] = useState<Plan>("individual");
  const isInd = plan === "individual";

  return (
    <section id="products" className="products" data-plan={plan}>
      <div className="rule" />
      <div className="products-head">
        <div className="section-label">Products</div>
        <h2 className="display">
          Products built for<br />oilfield intelligence.
        </h2>
        <p className="lead lead-narrow">
          Choose the layer that fits your archive, reporting, and operational
          knowledge workflows.
        </p>

        <div className="plan-toggle" role="tablist" aria-label="Pricing plan">
          <button
            type="button"
            className={`plan-opt${isInd ? " is-active" : ""}`}
            role="tab"
            aria-selected={isInd}
            onClick={() => setPlan("individual")}
          >
            Individual
          </button>
          <button
            type="button"
            className={`plan-opt${!isInd ? " is-active" : ""}`}
            role="tab"
            aria-selected={!isInd}
            onClick={() => setPlan("enterprise")}
          >
            Enterprise
          </button>
          <span className="plan-thumb" aria-hidden="true" />
        </div>
      </div>

      <div className="product-grid">
        {PRODUCTS.map((p) => (
          <article
            key={p.name}
            className={`product-card${p.flagship ? " product-flagship" : ""}`}
          >
            {p.flagship && <div className="product-flag">Flagship</div>}
            <div className="product-icon" aria-hidden="true">
              {p.icon}
            </div>

            <h3 className="product-name">{p.name}</h3>
            <p className="product-sub">{p.subtitle}</p>
            <p className="product-desc">{p.description}</p>

            <div className="price-block">
              <div className="price">
                {isInd ? (
                  <>
                    <span className="price-pre">From</span>
                    <span className="price-amt">{p.individualPrice}</span>
                    <span className="price-per">{p.individualPer}</span>
                  </>
                ) : (
                  <span className="price-amt">Custom</span>
                )}
              </div>
              <div className="price-note">
                <span>{isInd ? p.individualNote : p.enterpriseNote}</span>
              </div>
            </div>

            <a
              className={`btn btn-${p.ctaVariant === "primary" ? "primary" : "ghost"} btn-lg product-cta`}
              href={p.ctaHref}
            >
              <span>{isInd ? p.ctaIndividual : p.ctaEnterprise}</span>
              <span aria-hidden="true">→</span>
            </a>

            <div className="product-divider" />

            <ul className="product-features">
              {(isInd ? p.individualFeatures : p.enterpriseFeatures).map(
                (f, i) => (
                  <li key={i}>{f}</li>
                ),
              )}
            </ul>
          </article>
        ))}
      </div>

      <p className="products-fine">
        Prices are indicative and may vary by archive size, deployment model,
        and integration requirements.
      </p>
    </section>
  );
}
