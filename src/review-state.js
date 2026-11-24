export const initialPhase = "unassigned";

const transitions = {
  unassigned: { assign: "assigned" },
  assigned: { request: "awaiting", viewCorrection: "corrected" },
  awaiting: { viewCorrection: "corrected" },
  corrected: { recordDecision: "ready" },
  ready: { signOff: "signed" },
};

export function advanceReview(phase, action) {
  if (action === "reset") return initialPhase;
  return transitions[phase]?.[action] ?? phase;
}

export const reportStates = {
  unassigned: { title: "Case open", tone: "review", confirmed: 2, pending: 1, owner: "Unassigned", evidence: "Identifier conflict" },
  assigned: { title: "Case open", tone: "review", confirmed: 2, pending: 1, owner: "Pathology receiving", evidence: "Identifier conflict" },
  awaiting: { title: "Case open", tone: "review", confirmed: 2, pending: 1, owner: "Pathology receiving", evidence: "Awaiting evidence" },
  corrected: { title: "Case open", tone: "review", confirmed: 2, pending: 1, owner: "Pathology receiving", evidence: "Corrected receipt ready for review" },
  ready: { title: "Ready for sign-off", tone: "confirmed", confirmed: 3, pending: 0, owner: "Pathology receiving", evidence: "Review decision recorded" },
  signed: { title: "Case closed", tone: "confirmed", confirmed: 3, pending: 0, owner: "Pathology receiving", evidence: "Authorized sign-off recorded" },
};
