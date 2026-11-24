import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, CheckCircle, ClipboardText, Clock, FileText, Flask, ShieldCheck,
  UserCircle, WarningCircle,
} from "@phosphor-icons/react";
import { demoHref, demoInterest, products, siteHref } from "./content.js";
import { Comparison, Review } from "./Review.jsx";
import {
  Assurances, Closing, EvidenceList, FAQ, Intro, PilotCards, ProductGrid,
  Roles, SectionHeading, SourceCards, WorkflowDiagram,
} from "./Stories.jsx";

function ProductsPage() {
  return <div className="shell editorial-page">
    <Intro label="Products" title="Four products for one specimen handoff.">
      Start with the operating room’s expected list. Carry the evidence through matching, exception review, and staff-authorized closure.
    </Intro>
    <ProductGrid />
    <section className="editorial-section">
      <SectionHeading title="Follow the case across products.">Each product handles a distinct part of reconciliation and keeps the original evidence available to reviewers.</SectionHeading>
      <WorkflowDiagram />
    </section>
    <Closing interest="Full platform" />
  </div>;
}

function ProblemPage() {
  return <div className="shell editorial-page">
    <div className="page-split">
      <Intro label="The problem" title="The same handoff can leave different records.">
        The procedure team, transport team, and pathology lab each document their part of a handoff. Reviewers need to know what happened when one record is missing or the identifiers disagree.
      </Intro>
      <SourceCards explore />
    </div>
    <section className="editorial-section">
      <SectionHeading title="A discrepancy creates three jobs.">Staff have to find the evidence, decide who owns the issue, and document whether the handoff can close.</SectionHeading>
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
    </section>
    <div className="route-band">
      <div><h2>See who does what next.</h2><p>Explore the shared workflow by hospital role.</p></div>
      <a className="button" href={siteHref("/solutions")}>Explore solutions</a>
    </div>
  </div>;
}

function SolutionsPage() {
  return <div className="shell editorial-page">
    <Intro label="Solutions" title="Give each team a clear part in the review.">
      Operating room and pathology staff can follow the same handoff while the quality coordinator keeps review responsibilities visible.
    </Intro>
    <Roles />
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
    <div className="page-split platform-split">
      <Intro label="Platform" title="One review record, from source to sign-off.">
        SpecimenAlign compares the expected specimen list with transfer and pathology receipt records. Matching uses shared identifiers and timestamps to suggest which records belong together.
      </Intro>
      <WorkflowDiagram />
    </div>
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
  return <div className="shell editorial-page">
    <Intro label="Pricing" title="Pilot the workflow. Then scope a subscription.">
      Evaluate Handoff Match in one service before deciding how to roll out. Both engagements are quoted for the hospital’s scope.
    </Intro>
    <PilotCards />
    <section className="editorial-section">
      <SectionHeading title="What the pilot measures">Agree the measures with the hospital, then compare the same retrospective cases with the existing process.</SectionHeading>
      <div className="measure-grid" data-card-group>
        {[
          [Clock, "Review time", "Time to reconcile a handoff"],
          [UserCircle, "Assignment time", "Time to give an exception an owner"],
          [CheckCircle, "Discrepancies found", "Missing or conflicting records confirmed by staff"],
          [WarningCircle, "False flags", "Flagged records that reviewers clear without a discrepancy"],
        ].map(([Icon, title, detail]) => <article key={title} data-story-card>
          <Icon size={24} weight="duotone" aria-hidden="true" /><h3>{title}</h3><p>{detail}</p>
        </article>)}
      </div>
    </section>
    <section className="editorial-section faq-section">
      <SectionHeading title="Pricing and evaluation questions" /><FAQ />
    </section>
    <Closing title="Scope one OR service with us." detail="Bring your current handoff process and the source records you want to compare." />
  </div>;
}

function TrustPage() {
  return <div className="shell editorial-page">
    <Intro label="Deployment & data" title="Fit the hospital’s existing review process.">
      Start by agreeing the authorized source records, access roles, and escalation process with the hospital.
    </Intro>
    <Assurances />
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
    <div className="page-split about-split">
      <Intro label="About SpecimenAlign" title="A clearer record of every surgical specimen handoff.">
        We’re building SpecimenAlign for the hospital teams who document, receive, and reconcile surgical specimens. The work starts with a practical question. Do the records agree before the handoff closes?
      </Intro>
      <figure className="team-figure" data-reveal="right">
        <img src="/images/receiving-team.webp" width="1200" height="800" alt="Illustrative scene of hospital staff reviewing a sealed transport carrier at a receiving desk" />
        <figcaption>Illustration of a specimen handoff review.</figcaption>
      </figure>
    </div>
    <section className="editorial-section">
      <SectionHeading title="The people who make it work." />
      <div className="editorial-card-grid" data-card-group>
        {[
          [Flask, "Pathology operations director", "Owns the evaluation and decides which service and receiving lab should start."],
          [ClipboardText, "OR and pathology teams", "Compare what was expected with what the lab records say was received."],
          [UserCircle, "Specimen quality coordinator", "Maintains matching rules, routes open items, and reviews the closure history."],
        ].map(([Icon, title, detail]) => <article className="editorial-card" key={title} data-story-card>
          <span className="role-icon"><Icon size={25} weight="duotone" aria-hidden="true" /></span><h3>{title}</h3><p>{detail}</p>
        </article>)}
      </div>
    </section>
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

  return <div className="intake-card" data-reveal="right">
    {submitted ? <div className="intake-completion">
      <span className="role-icon"><CheckCircle size={25} weight="duotone" aria-hidden="true" /></span>
      <h2 ref={confirmation} tabIndex={-1}>{demo ? "Demo request preview complete" : "Contact form preview complete"}</h2>
      <p role="status">Your sample entries stayed on this device.</p>
      <button type="button" className="button button-outline" onClick={() => setSubmitted(false)}>Start again</button>
    </div> : <>
      <h2>{demo ? "Demo details" : "Your enquiry"}</h2>
      <p>Use sample business details. This preview form operates locally.</p>
      <form className="intake-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
        <div className="field-row">
          <label>Name<input ref={firstField} name="name" required autoComplete="name" /></label>
          <label>Work email<input name="email" required type="email" autoComplete="email" /></label>
        </div>
        <label>Hospital or network<input name="organization" required autoComplete="organization" /></label>
        {demo ? <label>Product interest<select name="interest" defaultValue={interestOptions.includes(requested) ? requested : "Handoff Match"}>
          {interestOptions.map((name) => <option key={name}>{name}</option>)}
        </select></label> : <label>Topic<select name="topic"><option>Product questions</option><option>Pilot and pricing</option><option>Workspace access</option></select></label>}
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
    <div className="page-split">
      <div>
        <Intro label="Request a demo" title="Walk through a surgical specimen handoff.">
          See how SpecimenAlign compares the records, investigates a discrepancy, and records a staff decision.
        </Intro>
        <EvidenceList sample={false} title="What we can cover" items={[
          ["The specimen list", "Case Capture"],
          ["A receipt mismatch", "Handoff Match"],
          ["Review and closure", "Exception Desk and Closure Report"],
        ]} />
        <a className="text-link" href={siteHref("/demo")}>Try the fictional case first <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <IntakeForm demo />
    </div>
  </div>;
}

function ContactPage() {
  return <div className="shell editorial-page intake-page">
    <div className="page-split">
      <div>
        <Intro label="Contact" title="Talk with us about your workflow.">
          Use this page for a general enquiry. For a walkthrough of a specific product or pilot scope, use the demo request.
        </Intro>
        <div className="contact-links">
          <a className="text-link" href={demoHref()}>Request a guided demo <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="text-link" href={siteHref("/pricing")}>See pilot and subscription scope <ArrowRight size={17} aria-hidden="true" /></a>
          <a className="text-link" href={siteHref("/sign-in")}>Workspace access <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      <IntakeForm />
    </div>
  </div>;
}

function PrivacyPage() {
  return <div className="shell editorial-page">
    <Intro label="Preview privacy" title="How this preview handles information.">
      The interactive workflow uses a fictional specimen handoff. Use sample business details when trying the demo or contact form.
    </Intro>
    <EvidenceList sample={false} title="Preview data handling" items={[
      ["Sample handoff", "Fictional records"],
      ["Form entries", "Kept in the current browser page"],
      ["Workspace access", "Hospital sign-in preview"],
    ]} />
    <div className="route-band">
      <div><h2>Planning an authorized pilot?</h2><p>See what participating teams would need to agree before reviewing hospital records.</p></div>
      <a className="button button-outline" href={siteHref("/trust")}>Deployment &amp; data</a>
    </div>
  </div>;
}

function DemoPage() {
  return <div className="demo-page">
    <div className="shell editorial-page">
      <Intro label="Interactive sample" title="Follow three specimens through one case.">
        Two receipts match the expected list. Inspect the third record, assign the discrepancy, and authorize closure when the evidence supports it.
      </Intro>
    </div>
    <Comparison />
    <Review />
    <div className="shell"><Closing /></div>
  </div>;
}

const pages = {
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
