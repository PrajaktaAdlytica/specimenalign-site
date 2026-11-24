import assert from "node:assert/strict";
import test from "node:test";
import { advanceReview, initialPhase, reportStates } from "../src/review-state.js";

test("requesting evidence keeps the assigned case open", () => {
  const assigned = advanceReview(initialPhase, "assign");
  const awaiting = advanceReview(assigned, "request");

  assert.equal(reportStates[awaiting].owner, "Pathology receiving");
  assert.equal(reportStates[awaiting].title, "Case open");
  assert.equal(reportStates[awaiting].pending, 1);
  assert.equal(advanceReview(awaiting, "signOff"), awaiting);
});

test("correction, review decision and sign-off are separate actions", () => {
  const assigned = advanceReview(initialPhase, "assign");
  const corrected = advanceReview(assigned, "viewCorrection");
  const ready = advanceReview(corrected, "recordDecision");
  const signed = advanceReview(ready, "signOff");

  assert.equal(reportStates[corrected].title, "Case open");
  assert.equal(advanceReview(corrected, "signOff"), corrected);
  assert.equal(reportStates[ready].title, "Ready for sign-off");
  assert.equal(reportStates[signed].title, "Case closed");
  assert.equal(reportStates[signed].confirmed, 3);
  assert.equal(advanceReview(signed, "reset"), initialPhase);
});
