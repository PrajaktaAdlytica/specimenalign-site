import { CompanyDetails } from "./Announcement.jsx";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, CaretDown, CheckCircle, ClipboardText, Clock, FileText, Flask, ShieldCheck,
  UserCircle, WarningCircle,
} from "@phosphor-icons/react";
import { demoHref, demoInterest, products, siteHref } from "./content.js";
import { Comparison, Review } from "./Review.jsx";
import { IllustratedStage, SceneBand, SceneHero, sceneArt } from "./Scenes.jsx";
import {
  Assurances, Closing, EvidenceList, FAQ, Intro, PilotCards, ProductGrid,
  Roles, SectionHeading, SourceCards, WorkflowDiagram,
} from "./Stories.jsx";

function ProductsPage() {
  return <div className="shell editorial-page catalog-page">
    <SceneHero label="Products" id="products-page-title" title="Four products for one specimen handoff."
      description="Start with the operating room’s expected list. Carry the evidence through matching, exception review, and staff-authorized closure."
      actions={<a className="button button-outline" href="#product-suite">Browse the suite</a>}>
      <IllustratedStage art={sceneArt.atlas} compact><div className="stage-summary">
        <strong>From case capture to staff sign-off</strong><span>Four views of the same handoff</span>
      </div></IllustratedStage>
    </SceneHero>
    <SceneBand tone="mint" labelledBy="product-suite">
      <SectionHeading id="product-suite" title="Explore the product suite." />
      <ProductGrid dimensional />
    </SceneBand>
    <section className="editorial-section">
      <SectionHeading title="Follow the case across products.">Each product handles a distinct part of reconciliation and keeps the original evidence available to reviewers.</SectionHeading>
      <WorkflowDiagram />
    </section>
    <Closing interest="Full platform" />
  </div>;
}

function ProblemPage() {
  return <div className="shell editorial-page">
    <SceneHero label="The problem" id="problem-page-title" title="The same handoff can leave different records."
      description="The procedure team, transport team, and pathology lab each document their part of a handoff. Reviewers need to know what happened when one record is missing or the identifiers disagree.">
      <IllustratedStage art={sceneArt["handoff-match"]} compact><SourceCards explore entrance={false} /></IllustratedStage>
    </SceneHero>
    <SceneBand tone="sand" labelledBy="problem-jobs-title">
      <SectionHeading id="problem-jobs-title" title="A discrepancy creates three jobs.">Staff have to find the evidence, decide who owns the issue, and document whether the handoff can close.</SectionHeading>
      <div className="editorial-card-grid" data-card-group>
        {[
          [FileText, "Find the original records", "Locate the procedure entry, the transport record, and the official lab intake before deciding whether they describe the same specimen."],
          [UserCircle, "Route the exception", "Ask the team closest to the source to verify the identifier or supply a missing receipt."],
          [CheckCircle, "Record the decision", "Keep the original conflict, the supporting record, and the authorized sign-off together."],
        ].map(([Icon, title, detail]) => <article className="editorial-card" key={title} data-story-card>
          <span className="role-icon"><Icon size={25} weight="duotone" aria-hidden="true" /></span>
          <h3>{title}</h3><p>{detail}</p>
        </article>)}
      </div>
    </SceneBand>
    <div className="route-band">
      <div><h2>See who does what next.</h2><p>Explore the shared workflow by hospital role.</p></div>
      <a className="button" href={siteHref("/solutions")}>Explore solutions</a>
    </div>
  </div>;
}

function SolutionsPage() {
  return <div className="shell editorial-page">
    <SceneHero label="Solutions" id="solutions-page-title" title="Give each team a clear part in the review."
      description="Operating room and pathology staff can follow the same handoff while the quality coordinator keeps review responsibilities visible."
      actions={<a className="button button-outline" href="#hospital-roles">Explore the roles</a>}>
      <IllustratedStage art={sceneArt.workspace} compact><div className="stage-summary">
        <strong>One shared handoff</strong><span>Operating room · Pathology receiving · Specimen quality</span>
      </div></IllustratedStage>
    </SceneHero>
    <SceneBand tone="mint" labelledBy="hospital-roles">
      <SectionHeading id="hospital-roles" title="Choose a point of view." />
      <Roles />
    </SceneBand>
    <section className="editorial-section">
      <SectionHeading label="For pathology operations directors" title="Choose one workflow to validate.">
        Start with one operating room service and its receiving lab, then look at reviewer workload and match quality before expanding.
      </SectionHeading>
      <PilotCards compact />
    </section>
    <Closing />
  </div>;
}

function PlatformPage() {
  return <div className="shell editorial-page">
    <SceneHero label="Platform" id="platform-page-title" title="One review record, from source to sign-off."
      description="SpecimenAlign compares the expected specimen list with transfer and pathology receipt records. Matching uses shared identifiers and timestamps to suggest which records belong together."
      actions={<a className="button button-outline" href={siteHref("/demo")}>Try the sample handoff</a>}>
      <IllustratedStage art={sceneArt.atlas}><div className="stage-summary">
        <strong>Link the original records to the case</strong><span>Procedure list · Transfer evidence · Pathology receipt</span>
      </div></IllustratedStage>
    </SceneHero>
    <SceneBand tone="blue" labelledBy="platform-flow-title">
      <SectionHeading id="platform-flow-title" title="Follow the evidence through the platform." />
      <WorkflowDiagram />
    </SceneBand>
    <section className="editorial-section">
      <SectionHeading title="Review the evidence behind a suggestion.">
        When the records disagree, reviewers can inspect the original evidence, assign follow-up, and record a decision before closure.
      </SectionHeading>
      <div className="page-split platform-evidence">
        <SourceCards />
        <div className="platform-rule" data-reveal="left">
          <span className="role-icon"><ShieldCheck size={26} weight="duotone" aria-hidden="true" /></span>
          <h3>Closure requires staff authorization.</h3>
          <p>The case retains the discrepancy, the evidence used to resolve it, and the recorded sign-off.</p>
          <a className="text-link" href={siteHref("/demo")}>Try the sample handoff <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <Closing interest="Full platform" />
  </div>;
}

function PricingPage() {
  return <div className="shell editorial-page pricing-page">
    <SceneHero label="Pricing" id="pricing-page-title" title="Pilot the workflow. Then scope a subscription."
      description="Evaluate Handoff Match in one service before deciding how to roll out. Both engagements are quoted in Czech koruna (CZK) for the hospital’s scope."
      actions={<a className="button" href="#pricing-options">Compare engagements</a>}>
      <IllustratedStage art={sceneArt.pricing}>
        <dl className="scope-snapshot">
          <div><dt>OR service</dt><dd>One</dd></div>
          <div><dt>Receiving lab</dt><dd>One</dd></div>
          <div><dt>Retrospective handoffs</dt><dd>100</dd></div>
        </dl>
      </IllustratedStage>
    </SceneHero>
    <SceneBand tone="sand" className="pricing-offers" labelledBy="pricing-options">
      <SectionHeading id="pricing-options" title="Choose how to get started.">Start with a scoped paid pilot or discuss an annual hospital subscription.</SectionHeading>
      <PilotCards />
    </SceneBand>
    <SceneBand tone="mint" labelledBy="pricing-measures">
      <SectionHeading id="pricing-measures" title="What the pilot measures">Agree the measures with the hospital, then compare the same retrospective cases with the existing process.</SectionHeading>
      <div className="measure-grid" data-card-group>
        {[
          [Clock, "Review time", "Time to reconcile a handoff"],
          [UserCircle, "Assignment time", "Time to give an exception an owner"],
          [CheckCircle, "Discrepancies found", "Missing or conflicting records confirmed by staff"],
          [WarningCircle, "False flags", "Flagged records that reviewers clear without a discrepancy"],
        ].map(([Icon, title, detail]) => <article key={title} data-story-card>
          <span className="role-icon"><Icon size={24} weight="duotone" aria-hidden="true" /></span><h3>{title}</h3><p>{detail}</p>
        </article>)}
      </div>
    </SceneBand>
    <section className="editorial-section faq-section">
      <SectionHeading title="Pricing and evaluation questions" /><FAQ />
    </section>
    <Closing title="Scope one OR service with us." detail="Bring your current handoff process and the source records you want to compare." />
  </div>;
}

function TrustPage() {
  return <div className="shell editorial-page">
    <SceneHero label="Deployment & data" id="deployment-page-title" title="Fit the hospital’s existing review process."
      description="Start by agreeing the authorized source records, access roles, and escalation process with the hospital.">
      <IllustratedStage art={sceneArt.pricing} compact><div className="stage-summary">
        <strong>Start with one OR service and one receiving lab</strong><span>Agree the source records and review responsibilities together.</span>
      </div></IllustratedStage>
    </SceneHero>
    <SceneBand tone="blue" labelledBy="access-roles-title">
      <SectionHeading id="access-roles-title" title="Set the rules for the pilot." />
      <Assurances />
    </SceneBand>
    <section className="editorial-section">
      <SectionHeading title="Agree what the pilot can use.">The first evaluation covers one operating room service and its receiving lab. Matching rules and permissions are part of the pilot scope.</SectionHeading>
      <div className="page-split">
        <WorkflowDiagram />
        <EvidenceList sample={false} title="Pilot scope to confirm" items={[
          ["Procedure source", "Authorized OR case records"],
          ["Intake source", "Official pathology receipt records"],
          ["Match review", "Compare identifiers and timestamps"],
          ["Escalation", "Existing hospital process"],
          ["Closure", "Authorized staff sign-off"],
        ]} />
      </div>
    </section>
    <Closing title="Let’s talk through deployment." detail="Bring your data and pathology operations leads into the scoping conversation." />
  </div>;
}

function AboutPage() {
  return <div className="shell editorial-page">
    <SceneHero label="About SpecimenAlign" id="about-page-title" title="A clearer record of every surgical specimen handoff."
      description="We’re building SpecimenAlign for the hospital teams who document, receive, and reconcile surgical specimens. The work starts with a practical question. Do the records agree before the handoff closes?">
      <IllustratedStage art={sceneArt.staff} caption="Illustration of a specimen handoff review." />
    </SceneHero>
    <SceneBand tone="mint" labelledBy="people-title">
      <SectionHeading id="people-title" title="The people who make it work." />
      <div className="editorial-card-grid" data-card-group>
        {[
          [Flask, "Pathology operations director", "Owns the evaluation and decides which service and receiving lab should start."],
          [ClipboardText, "OR and pathology teams", "Compare what was expected with what the lab records say was received."],
          [UserCircle, "Specimen quality coordinator", "Maintains matching rules, routes open items, and reviews the closure history."],
        ].map(([Icon, title, detail]) => <article className="editorial-card" key={title} data-story-card>
          <span className="role-icon"><Icon size={25} weight="duotone" aria-hidden="true" /></span><h3>{title}</h3><p>{detail}</p>
        </article>)}
      </div>
    </SceneBand>
    <Closing />
  </div>;
}

function IntakeForm({ demo = false }) {
  const [submitted, setSubmitted] = useState(false);
  const confirmation = useRef(null);
  const firstField = useRef(null);
  const wasSubmitted = useRef(false);
  const interestOptions = [...products.map(({ name }) => name), "Full platform"];
  const requested = demo ? demoInterest() : "";

  useEffect(() => {
    if (submitted) confirmation.current?.focus();
    else if (wasSubmitted.current) firstField.current?.focus();
    wasSubmitted.current = submitted;
  }, [submitted]);

  return <div className="intake-card" data-interior-panel>
    {submitted ? <div className="intake-completion">
      <span className="role-icon"><CheckCircle size={25} weight="duotone" aria-hidden="true" /></span>
      <h2 ref={confirmation} tabIndex={-1}>{demo ? "Demo request preview complete" : "Contact form preview complete"}</h2>
      <p role="status">Your sample entries stayed on this device.</p>
      <button type="button" className="button button-outline" onClick={() => setSubmitted(false)}>Start again</button>
    </div> : <>
      <h2>{demo ? "Demo details" : "Your enquiry"}</h2>
      <p>Use sample business details. Your entries stay in this browser.</p>
      <form className="intake-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <div className="field-row">
          <label>Name<input ref={firstField} name="name" required autoComplete="name" /></label>
          <label>Work email<input name="email" required type="email" autoComplete="email" /></label>
        </div>
        <label>Hospital or network<input name="organization" required autoComplete="organization" /></label>
        <label>
          {demo ? "Product interest" : "Topic"}
          <span className="intake-select">
            {demo ? <select name="interest" defaultValue={interestOptions.includes(requested) ? requested : "Handoff Match"}>
              {interestOptions.map((name) => <option key={name}>{name}</option>)}
            </select> : <select name="topic">
              <option>Product questions</option><option>Pilot and pricing</option><option>Workspace access</option>
            </select>}
            <CaretDown size={16} weight="bold" aria-hidden="true" />
          </span>
        </label>
        <label>{demo ? "What would you like to review? (optional)" : "Message"}
          <textarea name="context" rows="3" maxLength="1200" required={!demo}
            placeholder={demo ? "For example, one OR service and its receiving lab" : undefined} />
        </label>
        <button className="button" type="submit">{demo ? "Preview demo request" : "Preview message"}</button>
      </form>
    </>}
  </div>;
}

function RequestDemoPage() {
  return <div className="shell editorial-page intake-page">
    <SceneHero className="intake-scene" label="Request a demo" id="request-demo-page-title" title="Walk through a surgical specimen handoff."
      description="See how SpecimenAlign compares the records, investigates a discrepancy, and records a staff decision."
      below={<>
        <div className="intake-atlas-strip"><img src={sceneArt.atlas.src} width="1740" height="580" alt={sceneArt.atlas.alt} /></div>
        <EvidenceList heading="h2" sample={false} title="What we can cover" items={[
          ["The specimen list", "Case Capture"],
          ["A receipt mismatch", "Handoff Match"],
          ["Review and closure", "Exception Desk and Closure Report"],
        ]} />
        <a className="text-link" href={siteHref("/demo")}>Try the fictional case first <ArrowRight size={17} aria-hidden="true" /></a>
      </>}>
      <IntakeForm demo />
    </SceneHero>
  </div>;
}

function ContactPage() {
  return <div className="shell editorial-page intake-page">
    <SceneHero className="intake-scene" label="Contact" id="contact-page-title" title="Let’s talk specimen handoffs."
      description="Ask about the product, pilot scope, or workspace access."
      below={<>
        <div className="intake-desk-strip"><img src={sceneArt.workspace.src} width="1200" height="800" alt={sceneArt.workspace.alt} /></div>
        <CompanyDetails />
        <div className="contact-links">
          <a className="text-link" href={demoHref()}>Request a guided demo <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="text-link" href={siteHref("/pricing")}>See pilot and subscription scope <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="text-link" href={siteHref("/sign-in")}>Workspace access <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </>}>
      <IntakeForm />
    </SceneHero>
  </div>;
}

function PrivacyPage() {
  return <div className="shell editorial-page">
    <SceneHero label="Preview privacy" id="privacy-page-title" title="How this preview handles information."
      description="The interactive workflow uses a fictional specimen handoff. Use sample business details when trying the demo or contact form.">
      <div className="information-stage tone-mint" data-interior-panel>
        <EvidenceList heading="h2" sample={false} title="Preview data handling" items={[
          ["Sample handoff", "Fictional records"],
          ["Form entries", "Kept in the current browser page"],
          ["Workspace access", "Hospital sign-in preview"],
        ]} />
      </div>
    </SceneHero>
    <div className="route-band">
      <div><h2>Planning an authorized pilot?</h2><p>See what participating teams would need to agree before reviewing hospital records.</p></div>
      <a className="button button-outline" href={siteHref("/trust")}>Deployment &amp; data</a>
    </div>
  </div>;
}

function DemoPage() {
  return <div className="demo-page">
    <div className="shell editorial-page">
      <SceneHero label="Interactive sample" id="demo-page-title" title="Follow three specimens through one case."
        description="Two receipts match the expected list. Inspect the third record, assign the discrepancy, and authorize closure when the evidence supports it."
        actions={<a className="button" href="#comparison">Start the handoff</a>}>
        <IllustratedStage art={sceneArt.atlas}>
          <EvidenceList heading="h2" title="Case SA-DEMO-014" items={[
            ["Expected specimens", "3"], ["Confirmed receipts", "2"], ["Identifier discrepancy", "1 needs review", true],
          ]} />
        </IllustratedStage>
      </SceneHero>
    </div>
    <Comparison />
    <Review />
    <div className="shell"><Closing /></div>
  </div>;
}

function FundingPage() {
  return <article className="shell editorial-page press-page">
    <SceneHero label="Company news" id="funding-title"
      title="SpecimenAlign raises USD 550,000 from RedQueen Fund."
      description="Praha, Czechia · 28. 4. 2026">
      <IllustratedStage art={sceneArt.atlas} />
    </SceneHero>
    <div className="press-copy">
      <p>SpecimenAlign announces USD 550,000 in funding from RedQueen Fund on 28 April 2026. Based in Praha, Czechia, SpecimenAlign develops surgical specimen handoff reconciliation software for operating room and pathology teams.</p>
      <h2>Bringing the handoff records together</h2>
      <p>Procedure teams, transport teams and pathology labs may document the same specimen handoff in separate systems. SpecimenAlign brings the expected specimen list, transfer evidence and laboratory receipt records into one review workflow, helping staff investigate missing receipts and conflicting identifiers.</p>
      <p>The product suite includes Case Capture, Handoff Match, Exception Desk and Closure Report. Suggested matches show the supporting source evidence. Staff review discrepancies, record decisions and authorize closure.</p>
      <h2>A focused hospital evaluation</h2>
      <p>The initial evaluation covers one operating room service and its receiving lab using 100 authorized retrospective handoffs. The proposed measures include reconciliation time, exception assignment time, confirmed discrepancies and false flags. Expansion follows review of match quality and staff workload.</p>
      <h2>About SpecimenAlign</h2>
      <p>SpecimenAlign builds software for surgical specimen handoff reconciliation. Its users include operating room nurses and pathology receiving staff, with specimen quality coordinators overseeing unresolved cases and closure records.</p>
      <CompanyDetails />
      <p>Investor information is available on the <a href="https://redqueenfund.com">RedQueen Fund website</a>.</p>
    </div>
    <Closing />
  </article>;
}

const pages = {
  "/news/funding": FundingPage,
  "/products": ProductsPage, "/problem": ProblemPage, "/solutions": SolutionsPage,
  "/platform": PlatformPage, "/pricing": PricingPage, "/trust": TrustPage,
  "/about": AboutPage, "/contact": ContactPage, "/request-demo": RequestDemoPage,
  "/privacy": PrivacyPage, "/demo": DemoPage,
};

export function CompanyPage({ route }) {
  const Page = pages[route];
  return Page ? <Page /> : <div className="shell editorial-page">
    <Intro label="Page unavailable" title="We couldn’t find that page.">Visit the homepage or browse the SpecimenAlign products.</Intro>
    <div className="page-actions">
      <a className="button" href={siteHref("/")}>Go to homepage</a>
      <a className="button button-outline" href={siteHref("/products")}>Browse products</a>
    </div>
  </div>;
}
