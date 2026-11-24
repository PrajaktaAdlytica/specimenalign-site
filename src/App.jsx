import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowsLeftRight, CaretDown, Check, ClipboardText, Clock, FileText,
  Flask, List, ListChecks, Package, ShieldCheck, UserCircle, WarningCircle, X,
} from "@phosphor-icons/react";
import { useStoryMotion } from "./motion.js";
import { Comparison, Review } from "./Review.jsx";
import { productPath, products, readRoute, siteHref } from "./content.js";
import { ProductPage, SignInPage } from "./Pages.jsx";

const productIcons = [ClipboardText, ArrowsLeftRight, ListChecks, FileText];

function Brand() {
  return (
    <a href={siteHref("/#top")} className="brand" aria-label="SpecimenAlign home">
      <img src="/images/specimenalign-logo.svg" width="1309" height="221" alt="" />
    </a>
  );
}

function Button({ href, onClick, secondary = false, children }) {
  const className = secondary ? "button button-outline" : "button";
  return href
    ? <a className={className} href={href}>{children}<ArrowRight size={17} aria-hidden="true" /></a>
    : <button className={className} type="button" onClick={onClick}>{children}</button>;
}

function Header({ onDemo, home }) {
  const header = useRef(null);
  const homeLink = (anchor) => home ? anchor : siteHref("/" + anchor);

  function closeMenus() {
    header.current?.querySelectorAll("details[open]").forEach((menu) => { menu.open = false; });
  }

  useEffect(() => {
    function dismiss(event) {
      if (event.type === "keydown" && event.key !== "Escape") return;
      if (event.type === "pointerdown" && header.current?.contains(event.target)) return;
      const activeMenu = header.current?.querySelector("details[open]");
      if (!activeMenu) return;
      closeMenus();
      if (event.type === "keydown") activeMenu.querySelector("summary")?.focus();
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, []);

  function openDialog(callback) {
    closeMenus();
    callback();
  }

  return (
    <header className="site-header" ref={header}>
      <div className="shell header-inner">
        <Brand />
        <nav className="desktop-nav" aria-label="Main navigation">
          <details className="dropdown">
            <summary>Products <CaretDown size={12} aria-hidden="true" /></summary>
            <div className="dropdown-menu">
              {products.map((product, index) => {
                const Icon = productIcons[index];
                return <a href={siteHref(productPath(product))} key={product.slug} aria-label={product.name} onClick={closeMenus}>
                  <Icon size={18} aria-hidden="true" /><span>{product.name}</span>
                </a>;
              })}
              <a className="all-products" href={homeLink("#products")} onClick={closeMenus}>View all products</a>
            </div>
          </details>
          <a href={homeLink("#comparison")}>Workflow</a>
          <a href={homeLink("#pilot")}>Pilot</a>
        </nav>
        <div className="header-actions">
          <a className="text-button sign-in" href={siteHref("/sign-in")}>Sign in</a>
          <Button onClick={() => openDialog(onDemo)}>Request a demo</Button>
        </div>
        <details className="mobile-nav">
          <summary aria-label="Menu"><List size={24} aria-hidden="true" /></summary>
          <nav className="dropdown-menu" aria-label="Mobile navigation">
            <a href={homeLink("#products")} onClick={closeMenus}>Products</a>
            <a href={homeLink("#comparison")} onClick={closeMenus}>Workflow</a>
            <a href={homeLink("#pilot")} onClick={closeMenus}>Pilot</a>
            <a href={homeLink("#about")} onClick={closeMenus}>About</a>
            <Button onClick={() => openDialog(onDemo)}>Request a demo</Button>
          </nav>
        </details>
      </div>
    </header>
  );
}

const mapStops = [
  { name: "Operating room", source: "OR list", value: "DEMO-C03", x: "22%", Icon: ClipboardText },
  { name: "Transfer", source: "Transfer record", value: "DEMO-C03", x: "50%", Icon: Package },
  { name: "Pathology receiving", source: "Lab receipt", value: "DEMO-C30", x: "80%", Icon: Flask, conflict: true },
];

function Atlas({ onDemo }) {
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          <span className="hero-line"><span data-hero-line>See the handoff from</span></span>{" "}
          <span className="hero-line"><span data-hero-line>OR list to lab receipt.</span></span>
        </h1>
        <p data-hero-copy>Compare the records, assign discrepancies and document staff sign-off.</p>
        <div className="hero-actions" data-hero-copy>
          <Button onClick={onDemo}>Request a demo</Button>
          <Button href="#comparison" secondary>See a sample handoff</Button>
        </div>
      </div>

      <figure className="atlas">
        <div className="atlas-scene">
          <img className="atlas-art" data-atlas-art src="/images/atlas-map.webp" width="2172" height="724"
            alt="Illustrated floor plan showing an operating room, transfer area and pathology receiving desk" fetchPriority="high" />
          <div className="atlas-route" aria-hidden="true">
            <span className="route-solid" data-atlas-route />
            <span className="route-dotted" data-atlas-route />
          </div>
          <div className="atlas-conflict" data-atlas-conflict>Identifier conflict</div>
          {mapStops.map(({ name, source, value, x, Icon, conflict }) => (
            <div className={"atlas-stop" + (conflict ? " atlas-stop-conflict" : "")} style={{ "--stop-x": x }} key={source}>
              <span className="room-label" data-atlas-label>{name}</span>
              <span className="atlas-pin" aria-hidden="true" data-atlas-pin />
              <span className="atlas-stem" aria-hidden="true" data-atlas-stem />
              <div className="atlas-card-position">
                <div className="atlas-card" data-atlas-card>
                  <span className="atlas-card-title"><Icon size={20} aria-hidden="true" />{source}</span>
                  <span className={conflict ? "id-chip id-conflict" : "id-chip"}>
                    {conflict ? <WarningCircle size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}
                    <span>{value}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <figcaption><span>Fictional case</span><a href="#comparison">Follow the records <CaretDown size={14} aria-hidden="true" /></a></figcaption>
      </figure>
    </section>
  );
}

function ProductSuite() {
  const [active, setActive] = useState(null);
  const selected = products.find(({ slug }) => slug === active);

  return (
    <section className="shell chapter" id="products" aria-labelledby="products-title">
      <div className="chapter-heading">
        <h2 id="products-title" data-reveal="left">From capture to closure.</h2>
        <p data-reveal="right">Four tools carry the same case from its first source record to the signed report.</p>
      </div>
      <div className="product-grid" data-card-group>
        {products.map(({ slug, image, name, summary }) => (
          <button key={slug} id={"product-" + slug} className="product-card" type="button" data-story-card
            aria-expanded={active === slug} aria-controls="product-detail"
            onClick={() => setActive(active === slug ? null : slug)}>
            <img src={image} width="464" height="298" alt="" loading="lazy" />
            <span className="product-title">{name}<ArrowRight size={21} aria-hidden="true" /></span>
            <span className="product-summary">{summary}</span>
          </button>
        ))}
      </div>
      <div id="product-detail" className="product-detail" hidden={!selected}>
        {selected && <><div><strong>{selected.name}</strong><p>{selected.detail}</p></div>
          <a href={siteHref(productPath(selected))}>Explore {selected.name} <ArrowRight size={16} aria-hidden="true" /></a></>}
      </div>
    </section>
  );
}

function Pilot({ onDemo }) {
  return (
    <section className="shell chapter" id="pilot" aria-labelledby="pilot-title">
      <div className="pilot-panel">
        <div data-reveal="left">
          <h2 id="pilot-title">Start with one OR service and its receiving lab.</h2>
          <p>The paid Handoff Match pilot uses 100 authorized retrospective handoffs to compare review time, confirmed discrepancies and false flags against the existing process.</p>
          <Button onClick={onDemo}>Discuss a pilot</Button>
        </div>
        <div className="pilot-visual" data-reveal="right">
          <div className="pilot-route">
            <span><ClipboardText size={22} aria-hidden="true" />One OR service</span>
            <span className="pilot-connector" data-route-line aria-hidden="true" />
            <span><Flask size={22} aria-hidden="true" />Receiving lab</span>
          </div>
          <dl className="pilot-scope">
            <div><dt><Clock size={18} aria-hidden="true" /> Sample</dt><dd>100 retrospective handoffs</dd></div>
            <div><dt><ShieldCheck size={18} aria-hidden="true" /> Scope</dt><dd>Authorized records and existing review process</dd></div>
            <div><dt><ListChecks size={18} aria-hidden="true" /> Subscription</dt><dd>Annual, by procedure volume and sites</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function About({ onDemo }) {
  const roles = [
    { Icon: ClipboardText, title: "Operating room", detail: "Review the expected specimen list against what was documented in the procedure." },
    { Icon: Flask, title: "Pathology receiving", detail: "Compare receipts with transfer evidence and look into discrepancies." },
    { Icon: UserCircle, title: "Specimen quality coordinator", detail: "Maintain matching rules, assign unresolved cases and review closure history." },
  ];

  return (
    <section className="shell chapter about-chapter" id="about" aria-labelledby="about-title">
      <div className="chapter-heading">
        <h2 id="about-title" data-reveal="left">One case across the handoff.</h2>
        <p data-reveal="right">SpecimenAlign helps procedure and pathology teams reconcile the records that follow a surgical specimen.</p>
      </div>
      <div className="role-grid" data-card-group>
        {roles.map(({ Icon, title, detail }) => (
          <article className="role-card" data-story-card key={title}>
            <span className="role-icon"><Icon size={27} weight="duotone" aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <div id="contact" className="contact-band">
        <div data-reveal="left">
          <h2>Walk through a handoff with us.</h2>
          <p>Tell us which OR service and receiving lab you’d like to start with.</p>
        </div>
        <div data-reveal="right"><Button onClick={onDemo}>Request a demo</Button></div>
      </div>
    </section>
  );
}

function PreviewDialog({ interest, onClose }) {
  const dialog = useRef(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  return (
    <dialog ref={dialog} className="preview-dialog" data-lenis-prevent aria-labelledby="dialog-title" onCancel={(event) => {
      event.preventDefault();
      close();
    }}>
      <button className="icon-button dialog-close" type="button" aria-label="Close" onClick={close}>
        <X size={22} aria-hidden="true" />
      </button>
      {!submitted ? (
        <>
          <h2 id="dialog-title">Request a demo</h2>
          <p>Tell us about your operating room service and receiving lab. Use sample details in this preview.</p>
          <form className="demo-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
            <label>Name<input name="name" required autoComplete="name" /></label>
            <label>Work email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Hospital or network<input name="organization" required autoComplete="organization" /></label>
            <label>Product interest<select name="interest" defaultValue={interest}>
              {products.map(({ name }) => <option key={name}>{name}</option>)}
              <option>Full platform</option>
            </select></label>
            <button className="button" type="submit">Preview demo request</button>
          </form>
        </>
      ) : (
        <><h2 id="dialog-title">Demo request preview complete</h2><p role="status">Your sample details stayed on this device.</p>
          <Button onClick={close}>Done</Button></>
      )}
    </dialog>
  );
}

export function App() {
  const page = useRef(null);
  const [route, setRoute] = useState(readRoute);
  const [showDemo, setShowDemo] = useState(false);
  const product = products.find((item) => productPath(item) === route);
  const signIn = route === "/sign-in";
  const home = !product && !signIn;
  const onDemo = () => setShowDemo(true);
  const homeLink = (anchor) => home ? anchor : siteHref("/" + anchor);

  useStoryMotion(page, route);

  useEffect(() => {
    if (window.location.protocol !== "file:") return;
    function followLocalRoute() {
      setRoute(readRoute());
    }
    window.addEventListener("hashchange", followLocalRoute);
    return () => window.removeEventListener("hashchange", followLocalRoute);
  }, []);

  useEffect(() => {
    document.title = home
      ? "SpecimenAlign — Surgical specimen handoff reconciliation"
      : (product?.name ?? "Sign in") + " — SpecimenAlign";
    const anchor = home ? document.getElementById(window.location.hash.slice(1)) : null;
    const frame = requestAnimationFrame(() => {
      if (anchor) anchor.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [route, home, product]);

  return (
    <div id="top" ref={page}>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header onDemo={onDemo} home={home} />
      <div className="story-progress" data-story-progress aria-hidden="true" />
      <main id="main" key={route}>
        {home ? <>
          <Atlas onDemo={onDemo} />
          <Comparison />
          <Review />
          <ProductSuite />
          <Pilot onDemo={onDemo} />
          <About onDemo={onDemo} />
        </> : signIn ? <SignInPage /> : <ProductPage product={product} onDemo={onDemo} />}
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-brand"><Brand /><p>Surgical specimen handoff reconciliation</p></div>
          <nav aria-label="Footer navigation">
            <a href={homeLink("#products")}>Products</a>
            <a href={homeLink("#comparison")}>Sample handoff</a>
            <a href={homeLink("#pilot")}>Pilot</a>
            <a href={homeLink("#about")}>About</a>
            <a href={homeLink("#contact")}>Contact</a>
            <a href={siteHref("/sign-in")}>Sign in</a>
          </nav>
        </div>
      </footer>
      {showDemo && <PreviewDialog interest={product?.name ?? "Handoff Match"} onClose={() => setShowDemo(false)} />}
    </div>
  );
}
