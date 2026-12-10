export const products = [
  {
    slug: "case-capture", image: "/images/capture.webp", name: "Case Capture",
    summary: "Start with the operating room’s expected specimen list.",
    headline: "Give every specimen a record to match.",
    detail: "Create a reviewable list from the procedure documentation and keep the source record within reach.",
    audience: "Operating room nurses",
    output: "A reviewable list with a source link for each expected specimen.",
    target: "#record-fields",
    steps: [
      ["Open the case", "Start from the hospital’s procedure identifier and the documented specimen list."],
      ["Review the expected list", "Check the specimen identifiers and descriptions against the procedure record."],
      ["Keep the source in view", "Open the original entry if a specimen needs clarification during the handoff."],
    ],
    evidence: [["DEMO-A01", "Expected from OR"], ["DEMO-B02", "Expected from OR"], ["DEMO-C03", "Expected from OR"]],
    evidenceTitle: "Expected specimen list",
  },
  {
    slug: "handoff-match", image: "/images/match.webp", name: "Handoff Match",
    summary: "Compare procedure, transfer, and pathology receipt records.",
    headline: "Find where the records disagree.",
    detail: "Compare the three source records, see the identifiers and timestamps behind a suggested match, and flag what still needs review.",
    audience: "OR nurses and pathology receiving staff",
    output: "Suggested matches and a review queue for missing or conflicting records.",
    target: "#comparison", pilot: true,
    steps: [
      ["Compare the sources", "Bring together authorized case, transfer, and pathology intake records."],
      ["Inspect suggested matches", "Use identifiers and timestamps to see why records may belong together."],
      ["Flag ambiguous records", "Send missing receipts and conflicting identifiers to a reviewer with the source evidence."],
    ],
    evidence: [["OR list", "DEMO-C03"], ["Transfer record", "DEMO-C03"], ["Lab receipt", "DEMO-C30 · Needs review"]],
    evidenceTitle: "Compare source identifiers",
  },
  {
    slug: "exception-desk", image: "/images/exception.webp", name: "Exception Desk",
    summary: "Assign an owner and keep each discrepancy’s evidence together.",
    headline: "Give the discrepancy an owner.",
    detail: "Review the evidence side by side, follow the hospital’s escalation process, and record how a discrepancy was resolved.",
    audience: "Specimen quality coordinators",
    output: "An assigned exception with the source evidence and the reviewer’s decision.",
    target: "#review",
    steps: [
      ["Assign the exception", "Route an unresolved item to the appropriate team using the agreed review process."],
      ["Collect supporting evidence", "Keep the original discrepancy and any clarified receipt in the same case."],
      ["Record a decision", "Document what the reviewer found and why the match can move to sign-off."],
    ],
    evidence: [["Exception", "Identifier conflict"], ["Assigned to", "Pathology receiving"], ["Review state", "Awaiting evidence"]],
    evidenceTitle: "Exception assignment",
  },
  {
    slug: "closure-report", image: "/images/closure.webp", name: "Closure Report",
    summary: "See what was confirmed, what is open, and who signed off.",
    headline: "Keep the evidence with the sign-off.",
    detail: "Give the team a case-level record of confirmed receipts, outstanding items, reviewed evidence, and authorized closure.",
    audience: "Pathology receiving and specimen quality teams",
    output: "A case-level record of receipts, open items, and staff sign-off.",
    target: "#report",
    steps: [
      ["Check what remains open", "See confirmed and pending items alongside the latest evidence."],
      ["Review the decision", "Inspect the discrepancy, supporting records, and reviewer’s decision."],
      ["Authorize closure", "Record staff sign-off as a distinct step in the handoff history."],
    ],
    evidence: [["Confirmed receipts", "3 specimens"], ["Review decision", "Recorded"], ["Staff sign-off", "Demo pathology reviewer"]],
    evidenceTitle: "Signed fictional report",
  },
];

export const sitePages = {
  "/news/funding": ["SpecimenAlign raises USD 550,000 from RedQueen Fund", "Funding announcement dated 28 April 2026. SpecimenAlign, Praha, Czechia."],
  "/products": ["Products", "Explore the four SpecimenAlign products for surgical specimen handoff reconciliation."],
  "/problem": ["The problem", "See how missing receipts, conflicting identifiers, and unclear ownership complicate specimen handoff review."],
  "/solutions": ["Solutions", "Explore specimen handoff workflows for operating rooms, pathology receiving, and quality coordinators."],
  "/platform": ["Platform", "Follow procedure, transfer, and pathology receipt records through a shared case review and staff sign-off."],
  "/demo": ["Sample handoff", "Try a fictional three-specimen handoff from record comparison to staff sign-off."],
  "/pricing": ["Pricing", "Learn how the paid Handoff Match pilot and annual hospital subscription are scoped."],
  "/trust": ["Deployment & data", "Review the proposed deployment scope, access roles, source records, and hospital escalation process."],
  "/about": ["About", "Learn what SpecimenAlign is building for pathology operations teams."],
  "/team": ["Team", "Meet the people behind SpecimenAlign’s specimen handoff workflow."],
  "/contact": ["Contact", "Find the right route for pilot, product, or access questions."],
  "/request-demo": ["Request a demo", "Tell us about your workflow and what you would like to see in a guided SpecimenAlign demo."],
  "/sign-in": ["Sign in", "Access the hospital workspace preview or explore a fictional handoff."],
  "/privacy": ["Preview privacy", "Learn how this SpecimenAlign preview handles fictional data and form entries."],
};

export const workflowRoles = [
  {
    id: "operating-room", name: "Operating room", tag: "Document the expected specimens",
    context: "For OR nurses reviewing the procedure record.",
    detail: "See which specimens the case expects and where each identifier was recorded so the receiving team has a consistent list to check.",
    product: "case-capture", items: [["Procedure source", "OR case record"], ["Expected items", "3 specimens"], ["Open a source entry", "DEMO-C03"]],
  },
  {
    id: "receiving", name: "Pathology receiving", tag: "Compare the receipt against the handoff",
    context: "For staff at the pathology intake desk.",
    detail: "Inspect the original transfer and lab receipt side by side. When the identifiers disagree, route the discrepancy into review with both records attached.",
    product: "handoff-match", items: [["Transfer record", "DEMO-C03"], ["Lab receipt", "DEMO-C30"], ["Review state", "Identifier conflict"]],
  },
  {
    id: "quality", name: "Specimen quality", tag: "Bring open cases to a documented decision",
    context: "For the specimen quality coordinator.",
    detail: "Assign an unresolved item, confirm what evidence supports the decision, and check the closure history for recurring issues.",
    product: "exception-desk", items: [["Review owner", "Pathology receiving"], ["Evidence", "Corrected receipt reviewed"], ["Authorization", "Staff sign-off pending"]],
  },
];

export const pilotQuestions = [
  {
    question: "What does the paid pilot include?",
    answer: "The proposed evaluation covers one operating room service, its receiving lab, and 100 authorized retrospective handoffs. The scope and commercial terms are agreed with the hospital.",
  },
  {
    question: "How is the annual subscription scoped?",
    answer: "Annual hospital subscriptions are scoped by procedure volume and participating sites. The quote depends on the agreed rollout and workflow.",
  },
  {
    question: "What if the systems use different identifiers?",
    answer: "Test match quality on the approved sample first. Reviewers can inspect source identifiers and timestamps, and measure the effort and false flags when a reliable shared identifier is missing.",
  },
  {
    question: "Who authorizes case closure?",
    answer: "A staff member follows the hospital’s existing review and escalation process. The public sample shows a separate sign-off after the review decision is recorded.",
  },
];

export function productPath(product) {
  return "/products/" + product.slug;
}

export function siteHref(path = "/") {
  const anchor = path.startsWith("/#");
  if (window.location.protocol === "file:") return anchor ? path.slice(1) : "#" + path;
  return anchor || path.endsWith("/") ? path : path + "/";
}

export function demoHref(interest) {
  return siteHref("/request-demo") + (interest ? "?interest=" + encodeURIComponent(interest) : "");
}

export function demoInterest() {
  const { protocol, search, hash } = window.location;
  const params = protocol === "file:" ? hash.split("?")[1] : search;
  return new URLSearchParams(params).get("interest") || "Handoff Match";
}

export function readRoute() {
  const { protocol, hash, pathname } = window.location;
  const route = protocol === "file:" ? (hash.startsWith("#/") ? hash.slice(1).split("?")[0] : "/") : pathname;
  return route.replace(/\/+$/, "") || "/";
}
