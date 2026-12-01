import { Announcement } from "./Announcement.jsx";
import { ArrowRight, CaretDown, Check, ClipboardText, Flask, Package, WarningCircle } from "@phosphor-icons/react";
import { demoHref } from "./content.js";

const stops = [
  { name: "Operating room", source: "OR list", id: "DEMO-C03", Icon: ClipboardText },
  { name: "Transfer", source: "Transfer record", id: "DEMO-C03", Icon: Package },
  { name: "Pathology receiving", source: "Lab receipt", id: "DEMO-C30", Icon: Flask, conflict: true },
];

function HandoffRoute() {
  const confirmed = "M 183 272 H 318 L 362 255 H 500";
  const mismatch = "M 500 255 H 643 L 696 272 H 818";
  return <svg className="atlas-path" viewBox="0 0 1000 340" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <clipPath id="atlas-match-clip">
        <rect x="168" y="0" width="350" height="340" data-atlas-match-window />
      </clipPath>
      <clipPath id="atlas-issue-clip">
        <rect x="493" y="0" width="350" height="340" data-atlas-issue-window />
      </clipPath>
    </defs>
    <path className="atlas-path-edge" d={confirmed + " " + mismatch} />
    <path className="atlas-path-match" d={confirmed} clipPath="url(#atlas-match-clip)" />
    <path className="atlas-path-mismatch" d={mismatch} clipPath="url(#atlas-issue-clip)" />
    {[[183, 272], [500, 255], [818, 272]].map(([cx, cy], index) => <g key={cx} data-atlas-node>
      <circle className="atlas-node-ring" cx={cx} cy={cy} r="14" />
      <circle className={index === 2 ? "atlas-node atlas-node-issue" : "atlas-node"} cx={cx} cy={cy} r="7" />
    </g>)}
  </svg>;
}

export function HomeAtlas() {
  return <section className="hero atlas-hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <Announcement />
      <p className="section-label hero-kicker" data-hero-copy>Surgical specimen handoff reconciliation</p>
      <h1 id="hero-title">
        <span className="hero-line"><span data-hero-line>See the handoff from</span></span>{" "}
        <span className="hero-line"><span data-hero-line>OR list to lab receipt.</span></span>
      </h1>
      <p className="hero-description" data-hero-copy>Compare what the OR expected with what pathology received. Route discrepancies for review and document staff sign-off.</p>
      <div className="hero-actions" data-hero-copy>
        <a className="button button-feature" href="#comparison">Try the sample handoff <ArrowRight size={17} aria-hidden="true" /></a>
        <a className="button button-outline" href={demoHref()}>Request a demo</a>
      </div>
    </div>
    <figure className="cinematic-atlas" data-atlas-scene>
      <div className="atlas-viewport">
        <div className="atlas-camera" data-atlas-camera>
          <img className="atlas-model" data-atlas-model src="/images/atlas-stage.webp" width="1740" height="580"
            fetchPriority="high" alt="Cutaway model of an operating room, a connecting transfer corridor, and a pathology receiving desk" />
          <HandoffRoute />
        </div>
        <div className="atlas-evidence-strip" data-atlas-depth>
          {stops.map(({ name, source, id, Icon, conflict }) => <div className="atlas-evidence-slot" key={source}>
            <div className={conflict ? "atlas-evidence atlas-evidence-issue" : "atlas-evidence"} data-atlas-evidence>
              <div className="atlas-evidence-meta"><span>{name}</span></div>
              <div className="atlas-evidence-source"><Icon size={19} weight="duotone" aria-hidden="true" /><strong>{source}</strong></div>
              <span className={conflict ? "id-chip id-conflict" : "id-chip"}>
                {conflict ? <WarningCircle size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}{id}
              </span>
              {conflict && <small className="atlas-issue-note">Identifier conflict</small>}
            </div>
          </div>)}
        </div>
      </div>
      <figcaption><span>Fictional case SA-DEMO-014</span><a href="#comparison">Follow the records <CaretDown size={15} aria-hidden="true" /></a></figcaption>
    </figure>
  </section>;
}
