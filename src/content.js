export const products = [
  {
    slug: "case-capture", image: "/images/capture.webp", name: "Case Capture",
    summary: "Start with the operating room’s expected specimen list.",
    headline: "Give every specimen a record to match.",
    detail: "Create a reviewable list from the procedure documentation and keep the source record within reach.",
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

export function productPath(product) {
  return "/products/" + product.slug;
}

export function siteHref(path = "/") {
  const anchor = path.startsWith("/#");
  if (window.location.protocol === "file:") return anchor ? path.slice(1) : "#" + path;
  return anchor || path.endsWith("/") ? path : path + "/";
}

export function readRoute() {
  const { protocol, hash, pathname } = window.location;
  const route = protocol === "file:" ? (hash.startsWith("#/") ? hash.slice(1) : "/") : pathname;
  return route.replace(/\/+$/, "") || "/";
}
