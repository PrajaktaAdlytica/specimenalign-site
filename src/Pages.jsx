import { useState } from "react";
import { ArrowRight, ClipboardText, FileText, LockKey, MagnifyingGlass, UserCircle } from "@phosphor-icons/react";
import { demoHref, productPath, products, siteHref } from "./content.js";
import { Closing, EvidenceList, SectionHeading } from "./Stories.jsx";
import { IllustratedStage, SceneBand, SceneHero, sceneArt } from "./Scenes.jsx";

const stepIcons = [ClipboardText, MagnifyingGlass, FileText];

export function ProductPage({ product }) {
  const art = sceneArt[product.slug];
  return <div className="shell inner-page product-page">
    <a className="breadcrumb" href={siteHref("/products")}>All products</a>
    <SceneHero label={product.name} id="product-page-title" title={product.headline} description={product.detail}
      tag={product.pilot ? "Paid pilot" : undefined}
      actions={<>
        <a className="button button-feature" href={siteHref("/" + product.target)}>Try the sample handoff <ArrowRight size={17} aria-hidden="true" /></a>
        <a className="button button-outline" href={demoHref(product.name)}>Request a demo</a>
      </>}>
      <IllustratedStage art={art}>
        <EvidenceList heading="h2" title={product.evidenceTitle}
          items={product.evidence.map(([label, value]) => [label, value, value.includes("Needs review")])} />
      </IllustratedStage>
    </SceneHero>

    <SceneBand tone={art.tone} labelledBy="module-steps-title">
      <SectionHeading id="module-steps-title" title="How it works" />
      <ol className="workflow-steps" data-card-group>
        {product.steps.map(([title, detail], index) => {
          const Icon = stepIcons[index];
          return <li className="workflow-step" data-story-card key={title}>
            <div className="workflow-step-icon"><Icon size={24} weight="duotone" aria-hidden="true" /></div>
            <h3>{title}</h3><p>{detail}</p>
          </li>;
        })}
      </ol>
      <div className="workflow-context" data-reveal="up">
        <div><UserCircle size={20} aria-hidden="true" /><dl><dt>Who uses it</dt><dd>{product.audience}</dd></dl></div>
        <div><FileText size={20} aria-hidden="true" /><dl><dt>What it produces</dt><dd>{product.output}</dd></dl></div>
      </div>
    </SceneBand>

    <section className="editorial-section related-section" aria-labelledby="related-title">
      <SectionHeading id="related-title" title="Explore the rest of the handoff." />
      <nav className="related-link-grid" aria-label="Other products" data-card-group>
        {products.filter((item) => item !== product).map((item) => (
          <a key={item.slug} href={siteHref(productPath(item))} data-story-card>
            <span className={"related-art tone-" + sceneArt[item.slug].tone}><img src={item.image} width="464" height="298" loading="lazy" alt="" /></span>
            <span><strong>{item.name}</strong><small>{item.summary}</small></span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        ))}
      </nav>
    </section>
    <Closing title={"See " + product.name + " in a handoff."} interest={product.name} />
  </div>;
}

export function SignInPage() {
  const [started, setStarted] = useState(false);

  return <div className="shell inner-page sign-in-page">
    <SceneHero className="access-hero" label={<><LockKey size={17} weight="duotone" aria-hidden="true" /> Hospital workspace</>}
      id="sign-in-title" title="Sign in" description="Access your hospital’s SpecimenAlign workspace."
      below={<div className="access-control">
        <p>Try the hospital sign-in preview using fictional records.</p>
        <button className="button" type="button" aria-expanded={started} aria-controls="sign-in-preview"
          onClick={() => setStarted(!started)}>
          <LockKey size={18} aria-hidden="true" /> Preview hospital sign-in
        </button>
        <div id="sign-in-preview" className="sign-in-result" hidden={!started}>
          <p role="status">Hospital SSO is planned for deployed workspaces. Try the review flow with a fictional case.</p>
          <a href={siteHref("/demo")}>Open the sample handoff <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="access-help"><span>Need access?</span><a href={siteHref("/contact")}>Contact us <ArrowRight size={15} aria-hidden="true" /></a></div>
      </div>}>
      <IllustratedStage art={sceneArt.workspace}>
        <EvidenceList heading="h2" title="Sample workspace" items={[
          ["Case", "SA-DEMO-014"], ["Records", "3 expected specimens"], ["Review", "1 discrepancy needs review", true],
        ]} />
      </IllustratedStage>
    </SceneHero>
  </div>;
}
