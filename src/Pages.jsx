import { useState } from "react";
import { ArrowRight, ClipboardText, FileText, LockKey, MagnifyingGlass, WarningCircle } from "@phosphor-icons/react";
import { demoHref, productPath, products, siteHref } from "./content.js";
import { Closing } from "./Stories.jsx";

const stepIcons = [ClipboardText, MagnifyingGlass, FileText];

export function ProductPage({ product }) {
  return (
    <div className="shell inner-page">
      <a className="breadcrumb" href={siteHref("/products")}>All products</a>
      <section className="product-hero" aria-labelledby="product-page-title">
        <div data-reveal="left">
          <p className="page-context">{product.name}{product.pilot && <span>Paid pilot</span>}</p>
          <h1 id="product-page-title">{product.headline}</h1>
          <p className="page-intro">{product.detail}</p>
          <div className="page-actions">
            <a className="button" href={siteHref("/" + product.target)}>See the sample handoff</a>
            <a className="button button-outline" href={demoHref(product.name)}>Request a demo</a>
          </div>
        </div>
        <div className="module-visual" data-reveal="right">
          <img src={product.image} width="464" height="298" alt="" />
          <div className="module-evidence">
            <div className="module-evidence-heading"><h2>{product.evidenceTitle}</h2><span>Fictional case</span></div>
            <dl>
              {product.evidence.map(([label, value]) => {
                const needsReview = value.includes("Needs review");
                return <div key={label}>
                  <dt>{label}</dt>
                  <dd className={needsReview ? "evidence-review" : ""}>
                    {needsReview && <WarningCircle size={15} aria-hidden="true" />}{value}
                  </dd>
                </div>;
              })}
            </dl>
          </div>
        </div>
      </section>

      <section className="chapter" aria-labelledby="module-steps-title">
        <h2 className="inner-section-title" id="module-steps-title" data-reveal="up">How it works</h2>
        <div className="role-grid" data-card-group>
          {product.steps.map(([title, detail], index) => {
            const Icon = stepIcons[index];
            return <article className="role-card" data-story-card key={title}>
              <span className="role-icon"><Icon size={27} weight="duotone" aria-hidden="true" /></span>
              <h3>{title}</h3><p>{detail}</p>
            </article>;
          })}
        </div>
      </section>
      <nav className="related-products" aria-label="Other products">
        {products.filter((item) => item !== product).map((item) => (
          <a key={item.slug} href={siteHref(productPath(item))}>{item.name}<ArrowRight size={16} aria-hidden="true" /></a>
        ))}
      </nav>
      <Closing title={"See " + product.name + " in a handoff."} interest={product.name} />
    </div>
  );
}

export function SignInPage() {
  const [started, setStarted] = useState(false);

  return (
    <section className="shell inner-page sign-in-page" aria-labelledby="sign-in-title">
      <div className="sign-in-panel">
        <div className="sign-in-form" data-reveal="left">
          <span className="role-icon"><LockKey size={26} weight="duotone" aria-hidden="true" /></span>
          <h1 id="sign-in-title">Sign in</h1>
          <p>Access your hospital’s SpecimenAlign workspace.</p>
          <button className="button" type="button" aria-expanded={started} aria-controls="sign-in-preview"
            onClick={() => setStarted(!started)}>Preview hospital sign-in</button>
          <div id="sign-in-preview" className="sign-in-result" hidden={!started}>
            <p role="status">Hospital SSO is planned for deployed workspaces. Try the review flow with a fictional case.</p>
            <a href={siteHref("/demo")}>Open the sample handoff <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <small>Need access? <a href={siteHref("/contact")}>Contact us</a>.</small>
        </div>
        <div className="sign-in-atlas" data-reveal="right">
          <h2>From OR list<br /> to lab receipt.</h2>
          <img src="/images/atlas-map.webp" width="2172" height="724"
            alt="Illustrated route through the operating room, transfer area and pathology receiving" />
        </div>
      </div>
    </section>
  );
}
