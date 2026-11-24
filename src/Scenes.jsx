export const sceneArt = {
  "case-capture": {
    src: "/images/scene-case-capture.webp", tone: "mint",
    alt: "Dimensional illustration of a procedure binder beside three closed transport carriers",
  },
  "handoff-match": {
    src: "/images/scene-handoff-match.webp", tone: "blue",
    alt: "Dimensional illustration of two records being compared, with an offset amber tab",
  },
  "exception-desk": {
    src: "/images/scene-exception-desk.webp", tone: "sand",
    alt: "Dimensional illustration of a raised amber case folder in a review inbox",
  },
  "closure-report": {
    src: "/images/scene-closure-report.webp", tone: "blue",
    alt: "Dimensional illustration of an authorized closure packet on an archive tray",
  },
  pricing: {
    src: "/images/scene-pricing.webp", tone: "sand",
    alt: "Miniature operating room and pathology receiving stations connected for a single-service pilot",
  },
  workspace: {
    src: "/images/scene-workspace.webp", tone: "mint",
    alt: "Dimensional illustration of a pathology receiving workstation",
  },
  atlas: {
    src: "/images/atlas-stage.webp", tone: "blue", width: 1740, height: 580,
    alt: "Architectural cutaway showing the operating room, transfer corridor, and pathology receiving desk",
  },
  staff: {
    src: "/images/receiving-team.webp", tone: "mint", photo: true,
    alt: "Illustrative scene of hospital staff reviewing a sealed transport carrier at a receiving desk",
  },
};

export function SceneHero({
  label, title, description, id, tag, actions, below, children, className = "",
}) {
  return <section className={"scene-hero " + className} aria-labelledby={id} data-interior-hero>
    <div className="scene-copy">
      <p className="section-label scene-label" data-interior-copy>
        {label}{tag && <span>{tag}</span>}
      </p>
      <h1 id={id}><span data-interior-heading>{title}</span></h1>
      {description && <p className="scene-lead" data-interior-copy>{description}</p>}
      {actions && <div className="page-actions" data-interior-copy>{actions}</div>}
      {below && <div className="scene-below" data-interior-copy>{below}</div>}
    </div>
    <div className="scene-visual">{children}</div>
  </section>;
}

export function IllustratedStage({ art, caption, children, compact = false }) {
  return <figure className={"illustrated-stage tone-" + art.tone + (art.photo ? " photographic-stage" : "") + (compact ? " compact-stage" : "")}>
    <div className="stage-backdrop" aria-hidden="true"><div className="stage-grid" /></div>
    <div className="stage-depth" data-interior-depth>
      <img className="stage-image" data-interior-art src={art.src} width={art.width ?? 1200} height={art.height ?? 800}
        alt={art.alt} fetchPriority={compact ? "auto" : "high"} />
    </div>
    {children && <div className="stage-overlay" data-interior-panel>{children}</div>}
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

export function SceneBand({ tone = "mint", className = "", labelledBy, children }) {
  return <section className={"scene-band tone-" + tone + " " + className} aria-labelledby={labelledBy}>
    <div className="scene-band-grid" data-chapter-plane aria-hidden="true" />
    <div className="scene-band-content">{children}</div>
  </section>;
}
