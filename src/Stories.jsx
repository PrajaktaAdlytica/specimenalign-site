import { useState } from "react";
import {
  ArrowRight, Buildings, Check, ClipboardText, Clock, FileText, Flask,
  Package, ShieldCheck, UserCircle, WarningCircle,
} from "@phosphor-icons/react";
import { demoHref, pilotQuestions, productPath, products, siteHref, workflowRoles } from "./content.js";
import { sceneArt } from "./Scenes.jsx";

const sourceIcons = [ClipboardText, Package, Flask];

export function Intro({ label, title, children }) {
  return <div className="editorial-intro" data-reveal="up">
    <p className="section-label">{label}</p>
    <h1>{title}</h1>
    <p className="section-lead">{children}</p>
  </div>;
}

export function SectionHeading({ id, label, title, children }) {
  return <div className="editorial-heading">
    <div data-reveal="left">{label && <p className="section-label">{label}</p>}<h2 id={id}>{title}</h2></div>
    {children && <p className="section-lead" data-reveal="right">{children}</p>}
  </div>;
}

export function EvidenceList({ title, items, sample = true, heading: Heading = "h3" }) {
  return <div className="evidence-panel">
    <header><Heading>{title}</Heading>{sample && <span>Fictional case</span>}</header>
    <dl>{items.map(([label, value, review]) => <div key={label}>
      <dt>{label}</dt><dd className={review ? "evidence-review" : ""}>
        {review && <WarningCircle size={16} aria-hidden="true" />}{value}
      </dd>
    </div>)}</dl>
  </div>;
}

const problems = [
  { title: "Identifier conflict", explainer: "The transfer carries a different identifier from the lab receipt.", values: ["DEMO-C03", "DEMO-C03", "DEMO-C30"], state: "Needs staff review" },
  { title: "Missing receipt", explainer: "The expected specimen appears in the transfer log. The sample has no recorded lab receipt.", values: ["DEMO-C03", "DEMO-C03", "Receipt missing"], state: "Check the source records" },
  { title: "Unclear ownership", explainer: "The records show a discrepancy and the review still needs an owner.", values: ["DEMO-C03", "DEMO-C03", "DEMO-C30"], state: "Owner unassigned" },
];

export function SourceCards({ explore = false, entrance = true }) {
  const [active, setActive] = useState(0);
  const item = problems[active];
  return <figure className="source-figure" data-reveal={entrance ? "right" : undefined}>
    <div className="figure-top"><span>Three records for one specimen</span><small>Fictional case</small></div>
    {explore && <div className="scenario-controls" role="group" aria-label="Discrepancy scenario">
      {problems.map(({ title }, index) => <button key={title} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{title}</button>)}
    </div>}
    <div className="source-figure-rows" aria-live="polite">
      {["OR case record", "Transfer log", "Pathology receipt"].map((label, index) => {
        const Icon = sourceIcons[index];
        return <div className={index === 2 ? "source-row receipt-row" : "source-row"} key={label}>
          <span className="source-glyph"><Icon size={20} aria-hidden="true" /></span>
          <span>{label}</span><code>{item.values[index]}</code>
        </div>;
      })}
    </div>
    <figcaption aria-live="polite"><WarningCircle size={20} aria-hidden="true" /><div><strong>{item.state}</strong><span>{item.explainer}</span></div></figcaption>
  </figure>;
}

export function ProductGrid({ dimensional = false }) {
  return <div className={"product-grid catalog-grid" + (dimensional ? " dimensional-catalog" : "")} data-card-group>
    {products.map((product) => <a className="product-card catalog-card" href={siteHref(productPath(product))} key={product.slug} data-story-card>
      {dimensional
        ? <span className={"catalog-art tone-" + sceneArt[product.slug].tone}><img src={sceneArt[product.slug].src} width="1200" height="800" alt="" loading="lazy" /></span>
        : <img src={product.image} width="464" height="298" alt="" loading="lazy" />}
      <span className="product-title">{product.name}<ArrowRight size={21} aria-hidden="true" /></span>
      <span className="product-summary">{product.summary}</span>
    </a>)}
  </div>;
}

export function WorkflowDiagram() {
  return <figure className="platform-flow" data-reveal="up">
    <div className="flow-inputs" data-card-group>
      {["Procedure list", "Transfer evidence", "Lab intake"].map((item, index) => {
        const Icon = sourceIcons[index];
        return <div key={item} data-story-card><Icon size={24} weight="duotone" aria-hidden="true" />{item}</div>;
      })}
    </div>
    <div className="flow-junction" data-flow-connector aria-hidden="true" />
    <div className="flow-middle"><span>Handoff Match</span><strong>Compare records and inspect the evidence</strong></div>
    <div className="flow-junction" data-flow-connector aria-hidden="true" />
    <div className="flow-outputs">
      <div><WarningCircle size={24} weight="duotone" aria-hidden="true" /><span><strong>Exception Desk</strong><small>Assign issues for follow-up</small></span></div>
      <div><FileText size={24} weight="duotone" aria-hidden="true" /><span><strong>Closure Report</strong><small>Record staff-authorized closure</small></span></div>
    </div>
    <figcaption>Authorized source records stay linked to the case for review.</figcaption>
  </figure>;
}

export function Roles() {
  const [selected, setSelected] = useState(workflowRoles[0]);
  return <div className="role-showcase" data-reveal="up">
    <div className="role-selector" role="group" aria-label="Choose a hospital role">
      {workflowRoles.map((role) => <button key={role.id} type="button"
        aria-pressed={selected.id === role.id} onClick={() => setSelected(role)}>{role.name}</button>)}
    </div>
    <div className="role-showcase-body" aria-live="polite">
      <div>
        <p className="section-label">{selected.context}</p>
        <h2>{selected.tag}</h2>
        <p>{selected.detail}</p>
        <a className="text-link" href={siteHref("/products/" + selected.product)}>Explore the product <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <EvidenceList title={selected.name + " view"} items={selected.items} />
    </div>
  </div>;
}

export function PilotCards({ compact = false }) {
  const cardDetails = [
    { name: "Paid Handoff Match pilot", Icon: Clock, lead: "Test one OR service and its receiving lab. Quoted in CZK.",
      details: ["100 authorized retrospective handoffs", "Compare reviewer time and discrepancy findings", "Review false flags and match quality"],
      action: "Discuss pilot scope", compactAction: "Explore the paid pilot", interest: "Handoff Match" },
    { name: "Annual hospital subscription", Icon: Buildings, lead: "Scope an ongoing rollout after the evaluation. Annual pricing in CZK.",
      details: ["Annual agreement", "Scoped by procedure volume and participating sites", "Expand by service or site after validation"],
      action: "Discuss an annual rollout", compactAction: "Explore annual pricing", interest: "Full platform" },
  ];
  return <div className="engagement-grid" data-card-group>
    {cardDetails.map(({ name, Icon, lead, details, action, compactAction, interest }) => <article className="engagement-card" key={name} data-story-card>
      <span className="role-icon"><Icon size={26} weight="duotone" aria-hidden="true" /></span>
      <h3>{name}</h3><p>{lead}</p>
      <ul>{details.map((detail) => <li key={detail}><Check size={16} aria-hidden="true" />{detail}</li>)}</ul>
      <a className={compact ? "text-link" : "button button-outline"} href={compact ? siteHref("/pricing") : demoHref(interest)}>
        {compact ? compactAction : action}<ArrowRight size={16} aria-hidden="true" />
      </a>
    </article>)}
  </div>;
}

export function FAQ({ questions = pilotQuestions }) {
  return <div className="faq-list" data-reveal="up">
    {questions.map(({ question, answer }) => <details key={question}>
      <summary>{question}</summary><p>{answer}</p>
    </details>)}
  </div>;
}

export function Assurances() {
  return <div className="role-grid" data-card-group>
    {[
      [ShieldCheck, "Authorized source records", "Agree which hospital records the pilot can use and how review access is granted."],
      [UserCircle, "Role-based review", "Define who can compare records, maintain rules, assign exceptions, and authorize closure."],
      [ClipboardText, "Existing hospital process", "Follow the hospital’s procedure and specimen identifiers, review rules, and escalation process."],
    ].map(([Icon, title, copy]) => <article className="role-card" key={title} data-story-card>
      <span className="role-icon"><Icon size={25} weight="duotone" aria-hidden="true" /></span>
      <h3>{title}</h3><p>{copy}</p>
    </article>)}
  </div>;
}

export function Closing({ title = "Walk through a handoff with us.", detail = "Tell us which OR service and receiving lab you’d like to start with.", interest, showHandoff = false }) {
  return <div className={"contact-band" + (showHandoff ? " contact-band-handoff" : "")}>
    <div className="contact-band-copy" data-reveal="left">
      <h2>{title}</h2><p>{detail}</p>
      <a className="button button-feature" href={demoHref(interest)}>Request a guided demo <ArrowRight size={17} aria-hidden="true" /></a>
    </div>
    {showHandoff ? <div className="closing-scene" data-reveal="right">
      <img src={sceneArt.atlas.src} width="1740" height="580" loading="lazy" alt={sceneArt.atlas.alt} />
      <div className="closing-receipts">
        <div><ClipboardText size={20} aria-hidden="true" /><span>Expected by the OR</span><strong>3</strong></div>
        <div><Check size={20} aria-hidden="true" /><span>Matched by the lab</span><strong>2</strong></div>
        <div><WarningCircle size={20} aria-hidden="true" /><span>Needs staff review</span><strong>1</strong></div>
      </div>
      <small>Fictional handoff</small>
    </div> : <div className="contact-band-art" aria-hidden="true">
      <img src={sceneArt.workspace.src} width="1200" height="800" loading="lazy" alt="" />
    </div>}
  </div>;
}
