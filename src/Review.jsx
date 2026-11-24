import { useEffect, useReducer, useRef, useState } from "react";
import {
  ArrowRight, Check, Circle, ClipboardText, FileText, Flask, Package,
  UserCircle, WarningCircle,
} from "@phosphor-icons/react";
import { advanceReview, initialPhase, reportStates } from "./review-state.js";

const records = [
  { id: "DEMO-A01", receipt: "DEMO-A01", confirmed: true },
  { id: "DEMO-B02", receipt: "DEMO-B02", confirmed: true },
  { id: "DEMO-C03", receipt: "DEMO-C30", confirmed: false },
];

const sources = [
  { name: "OR list", room: "Operating room", time: "10:24", Icon: ClipboardText },
  { name: "Transfer", room: "Transfer", time: "10:41", Icon: Package },
  { name: "Lab receipt", room: "Pathology receiving", time: "10:58", Icon: Flask },
];

function Status({ tone, children }) {
  const Icon = tone === "confirmed" ? Check : tone === "review" ? WarningCircle : Circle;
  return <span className={"status status-" + tone}><Icon size={17} aria-hidden="true" />{children}</span>;
}

export function Comparison() {
  const [selected, setSelected] = useState(records[2]);
  const conflict = !selected.confirmed;

  return (
    <section id="comparison" className="shell chapter comparison-chapter" aria-labelledby="comparison-title">
      <div className="chapter-heading">
        <h2 id="comparison-title" data-reveal="left">Three records.<br /> One handoff.</h2>
        <p data-reveal="right">Two specimens have confirmed receipts. Select a specimen to see how the operating room, transfer and pathology records line up.</p>
      </div>

      <div className="handoff-board" data-reveal="up">
        <aside className="case-progress" aria-label="Case progress">
          <h3>Case progress</h3>
          <a className="step step-complete" href="#record-fields"><Check size={17} aria-hidden="true" /> Compare records</a>
          <a className="step step-active" href="#review"><WarningCircle size={17} aria-hidden="true" /> Review exception</a>
          <a className="step" href="#report"><Circle size={17} aria-hidden="true" /> Sign-off</a>
        </aside>

        <div className="handoff-content">
          <div className="board-heading">
            <h3>Handoff record <small>Fictional case</small></h3>
            <div className="board-count">
              <Status tone="confirmed">2 confirmed</Status>
              <Status tone="review">Needs review</Status>
            </div>
          </div>

          <div className="source-timeline" aria-label={"Source timeline for " + selected.id}>
            <div className="timeline-head" aria-hidden="true">
              <span />
              {sources.map(({ room, time }) => (
                <span key={room}><strong>{room}</strong><small>{time} · Sample</small></span>
              ))}
            </div>
            {sources.map(({ name, room, Icon }, sourceIndex) => {
              const hasConflict = conflict && sourceIndex === 2;
              const value = sourceIndex === 2 ? selected.receipt : selected.id;

              return (
                <div className={"timeline-row" + (hasConflict ? " timeline-row-conflict" : "")} key={name}>
                  <span className="timeline-source"><Icon size={21} aria-hidden="true" />{name}</span>
                  <span className="mobile-room">{room}</span>
                  <div className="timeline-track" data-timeline-track>
                    {sources.map((source, index) => (
                      <span className="timeline-cell" key={source.name}>
                        {sourceIndex === index
                          ? <span className={hasConflict ? "id-chip id-conflict" : "id-chip"} data-record-hit>
                            {hasConflict ? <WarningCircle size={15} aria-hidden="true" /> : <Check size={15} aria-hidden="true" />}
                            {value}
                          </span>
                          : <span className="timeline-dot" aria-hidden="true" />}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="board-footer">
            <span className="review-owner"><Flask size={18} aria-hidden="true" /> Pathology receiving</span>
            <span>{conflict ? "Needs staff review" : "Receipt confirmed"}</span>
            <a href="#review" className="button button-outline button-small">Open sample <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>

      <div className="record-inspector" id="record-fields" data-reveal="down">
        <div>
          <h3>Inspect an expected specimen</h3>
          <div className="specimen-select" role="group" aria-label="Select a specimen">
            {records.map((record) => (
              <button type="button" key={record.id} className="specimen-button"
                aria-pressed={selected.id === record.id} onClick={() => setSelected(record)}>
                {record.confirmed ? <Check size={17} aria-hidden="true" /> : <WarningCircle size={17} aria-hidden="true" />}
                {record.id}
              </button>
            ))}
          </div>
        </div>
        <div className="record-values" aria-live="polite">
          <div><strong>Transfer record</strong><code>{selected.id}</code></div>
          <div><strong>Lab receipt</strong><code>{selected.receipt}</code></div>
          <Status tone={conflict ? "review" : "confirmed"}>{conflict ? "Identifier conflict" : "Identifiers agree"}</Status>
        </div>
      </div>
    </section>
  );
}

export function Review() {
  const [phase, dispatch] = useReducer(advanceReview, initialPhase);
  const previousPhase = useRef(phase);
  const nextAction = useRef(null);
  const state = reportStates[phase];
  const canViewCorrection = phase === "assigned" || phase === "awaiting";
  const correctionVisible = ["corrected", "ready", "signed"].includes(phase);
  const activeStep = phase === "unassigned" ? 0 : phase === "ready" || phase === "signed" ? 2 : 1;

  useEffect(() => {
    if (previousPhase.current === phase) return;
    previousPhase.current = phase;
    nextAction.current?.focus();
  }, [phase]);

  return (
    <section id="review" className="shell chapter review-chapter" aria-labelledby="review-title">
      <div className="chapter-heading">
        <h2 id="review-title" data-reveal="left">Give the discrepancy<br /> a next step.</h2>
        <p data-reveal="right">Assign pathology receiving, review the source evidence and record a decision. Staff authorize closure in a separate step.</p>
      </div>

      <ol className="review-flow" aria-label="Review steps" data-card-group>
        {[
          { label: "Assign an owner", Icon: UserCircle },
          { label: "Review the evidence", Icon: ClipboardText },
          { label: "Authorize closure", Icon: FileText },
        ].map(({ label, Icon }, index) => {
          const complete = index < activeStep || phase === "signed";
          return <li key={label} className={complete ? "flow-complete" : ""}
            aria-current={!complete && index === activeStep ? "step" : undefined} data-story-card>
            {complete ? <Check size={20} aria-hidden="true" /> : <Icon size={20} aria-hidden="true" />}
            <span>{label}</span>
          </li>;
        })}
      </ol>
      <div className="review-grid">
        <div className="review-card" data-reveal="left">
          <header className="review-header">
            <WarningCircle size={22} aria-hidden="true" />
            <div><h3>Identifier conflict</h3><p>Fictional case SA-DEMO-014</p></div>
          </header>
          <div className="review-sources">
            <div><span>Transfer record</span><code>DEMO-C03</code></div>
            <div><span>Original lab receipt</span><code>DEMO-C30</code></div>
          </div>

          <div className="owner-line">
            <UserCircle size={20} aria-hidden="true" />
            <span>Review owner <strong>{state.owner}</strong></span>
          </div>

          <div className="review-controls">
            {phase === "unassigned" && (
              <button ref={nextAction} type="button" className="button" onClick={() => dispatch("assign")}>Assign to pathology receiving</button>
            )}
            {phase === "assigned" && (
              <button ref={nextAction} type="button" className="button button-outline" onClick={() => dispatch("request")}>Request more evidence</button>
            )}
            {canViewCorrection && (
              <button ref={phase === "awaiting" ? nextAction : null} type="button" className="button" onClick={() => dispatch("viewCorrection")}>View corrected demo receipt</button>
            )}
          </div>

          {phase === "awaiting" && (
            <p className="review-note" role="status">Follow-up recorded. The case stays open while receiving waits for supporting evidence.</p>
          )}
          {correctionVisible && (
            <div className="correction">
              <div><strong>Corrected demo receipt</strong><code>DEMO-C03</code></div>
              <p>The prior receipt remains in the history. The corrected source supports a match after staff review.</p>
              {phase === "corrected" && (
                <button ref={nextAction} type="button" className="button" onClick={() => dispatch("recordDecision")}>Record review decision</button>
              )}
            </div>
          )}
        </div>

        <article className="review-card report" id="report" aria-labelledby="report-title" data-reveal="right">
          <header className="review-header">
            <FileText size={22} aria-hidden="true" />
            <div><h3 id="report-title">Closure report</h3><p>Fictional case SA-DEMO-014</p></div>
          </header>
          <div aria-live="polite">
            <Status tone={state.tone}>{state.title}</Status>
            <p className="report-count"><strong>{state.confirmed} confirmed</strong><span>{state.pending} pending</span></p>
            <dl className="report-list">
              <div><dt>Review owner</dt><dd>{state.owner}</dd></div>
              <div><dt>Evidence</dt><dd>{state.evidence}</dd></div>
              <div><dt>Authorized sign-off</dt><dd>{phase === "signed" ? "Demo pathology reviewer" : "Pending"}</dd></div>
            </dl>
          </div>

          {phase === "ready" && (
            <button ref={nextAction} type="button" className="button" onClick={() => dispatch("signOff")}>Simulate staff sign-off</button>
          )}
          {phase === "signed" && (
            <p ref={nextAction} tabIndex={-1} className="review-note signed-note">The report retains the conflict, corrected receipt and staff decision.</p>
          )}
          {phase !== "unassigned" && (
            <button type="button" className="text-button reset-button" onClick={() => dispatch("reset")}>Reset sample</button>
          )}
        </article>
      </div>
    </section>
  );
}
