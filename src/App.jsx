import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowsLeftRight, CaretDown, Check, ClipboardText, FileText,
  Flask, List, ListChecks, Package, WarningCircle,
} from "@phosphor-icons/react";
import { CompanyPage } from "./CompanyPages.jsx";
import { ProductPage, SignInPage } from "./Pages.jsx";
import { Comparison, Review } from "./Review.jsx";
import { Closing, FAQ, PilotCards, ProductGrid, Roles, SectionHeading, SourceCards } from "./Stories.jsx";
import { demoHref, productPath, products, readRoute, siteHref, sitePages } from "./content.js";
import { useStoryMotion } from "./motion.js";

const productIcons = [ClipboardText, ArrowsLeftRight, ListChecks, FileText];
const navItems = [
  ["Platform", "/platform"], ["The problem", "/problem"],
  ["Solutions", "/solutions"], ["Pricing", "/pricing"], ["About", "/about"],
];

function Brand() {
  return <a href={siteHref("/#top")} className="brand" aria-label="SpecimenAlign home">
    <img src="/images/specimenalign-logo.svg" width="1309" height="221" alt="" />
  </a>;
}

function Header({ route }) {
  const header = useRef(null);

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

  function navLink([label, path]) {
    return <a href={siteHref(path)} key={path} aria-current={route === path ? "page" : undefined} onClick={closeMenus}>{label}</a>;
  }

  return <header className="site-header" ref={header}>
    <div className="shell header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        <details className="dropdown">
          <summary>Products <CaretDown size={12} aria-hidden="true" /></summary>
          <div className="dropdown-menu product-menu">
            {products.map((product, index) => {
              const Icon = productIcons[index];
              return <a href={siteHref(productPath(product))} key={product.slug} aria-label={product.name} onClick={closeMenus}>
                <span className="menu-icon"><Icon size={19} aria-hidden="true" /></span>
                <span><strong>{product.name}</strong><small>{product.summary}</small></span>
              </a>;
            })}
            <a className="all-products" href={siteHref("/products")} onClick={closeMenus}>View all products <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </details>
        {navItems.map(navLink)}
      </nav>
      <div className="header-actions">
        <a className="text-button sign-in" href={siteHref("/sign-in")} aria-current={route === "/sign-in" ? "page" : undefined}>Sign in</a>
        <a className="button" href={demoHref()}>Request a demo</a>
      </div>
      <details className="mobile-nav">
        <summary aria-label="Menu"><List size={24} aria-hidden="true" /></summary>
        <nav className="dropdown-menu" aria-label="Mobile navigation">
          {navLink(["Products", "/products"])}
          {navItems.map(navLink)}
          {navLink(["Sample handoff", "/demo"])}
          <a className="button" href={demoHref()} onClick={closeMenus}>Request a demo</a>
        </nav>
      </details>
    </div>
  </header>;
}

const mapStops = [
  { name: "Operating room", source: "OR list", value: "DEMO-C03", x: "22%", Icon: ClipboardText },
  { name: "Transfer", source: "Transfer record", value: "DEMO-C03", x: "50%", Icon: Package },
  { name: "Pathology receiving", source: "Lab receipt", value: "DEMO-C30", x: "80%", Icon: Flask, conflict: true },
];

function Atlas() {
  return <section className="hero shell" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="section-label hero-kicker" data-hero-copy>Surgical specimen handoff reconciliation</p>
      <h1 id="hero-title">
        <span className="hero-line"><span data-hero-line>See the handoff from</span></span>{" "}
        <span className="hero-line"><span data-hero-line>OR list to lab receipt.</span></span>
      </h1>
      <p className="hero-description" data-hero-copy>Compare what the OR expected with what pathology received. Route discrepancies for review and document staff sign-off.</p>
      <div className="hero-actions" data-hero-copy>
        <a className="button" href={demoHref()}>Request a demo</a>
        <a className="button button-outline" href="#comparison">See a sample handoff <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
    </div>
    <figure className="atlas">
      <div className="atlas-scene">
        <img className="atlas-art" data-atlas-art src="/images/atlas-map.webp" width="2172" height="724"
          alt="Illustrated floor plan showing an operating room, transfer area and pathology receiving desk" fetchPriority="high" />
        <div className="atlas-route" aria-hidden="true">
          <span className="route-solid" data-atlas-route /><span className="route-dotted" data-atlas-route />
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
                  {conflict ? <WarningCircle size={16} aria-hidden="true" /> : <Check size={16} aria-hidden="true" />}<span>{value}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <figcaption><span>Fictional case</span><a href="#comparison">Follow the records <CaretDown size={14} aria-hidden="true" /></a></figcaption>
    </figure>
  </section>;
}

function HomePage() {
  return <>
    <Atlas />
    <section className="shell home-chapter page-split home-problem" id="problem" aria-labelledby="home-problem-title">
      <div className="split-copy" data-reveal="left">
        <p className="section-label">The problem</p>
        <h2 id="home-problem-title">A handoff can have three versions.</h2>
        <p>The operating room documents what it sends. Transport records what moves. The lab records what arrives. When one identifier differs, staff have to track down the original records before they can close the case.</p>
        <a className="text-link" href={siteHref("/problem")}>See where handoffs break down <ArrowRight size={17} aria-hidden="true" /></a>
      </div>
      <SourceCards />
    </section>
    <section className="shell home-chapter" id="products" aria-labelledby="home-products-title">
      <SectionHeading id="home-products-title" label="Products" title="From capture to closure.">
        Four products carry the expected specimen list, source evidence, review decisions, and sign-off through one case.
      </SectionHeading>
      <ProductGrid />
      <div className="section-actions"><a className="button button-outline" href={siteHref("/products")}>Explore all products</a></div>
    </section>
    <Comparison />
    <Review />
    <section className="shell home-chapter" id="solutions" aria-labelledby="home-solutions-title">
      <SectionHeading id="home-solutions-title" label="Solutions" title="One handoff, three perspectives.">
        Explore what each team needs to see and do as the case moves from the operating room to pathology.
      </SectionHeading>
      <Roles />
      <div className="section-actions">
        <a className="text-link" href={siteHref("/solutions")}>Explore solutions by role <ArrowRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href={siteHref("/trust")}>Understand deployment and access <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
    <section className="shell home-chapter" id="pilot" aria-labelledby="home-pricing-title">
      <SectionHeading id="home-pricing-title" label="Pricing" title="Start with one service.">
        Evaluate 100 authorized retrospective handoffs with one OR service and its receiving lab before expanding.
      </SectionHeading>
      <PilotCards compact />
    </section>
    <section className="shell home-chapter faq-section" id="faq" aria-labelledby="home-faq-title">
      <SectionHeading id="home-faq-title" title="Questions before you start" />
      <FAQ />
    </section>
    <section className="shell home-chapter" id="contact" aria-label="Contact SpecimenAlign"><Closing /></section>
  </>;
}

const footerColumns = [
  ["Products", products.map((product) => [product.name, productPath(product)])],
  ["Explore", [["Platform", "/platform"], ["The problem", "/problem"], ["Solutions", "/solutions"], ["Deployment & data", "/trust"]]],
  ["Get started", [["Pricing", "/pricing"], ["Sample handoff", "/demo"], ["Request a demo", "/request-demo"], ["Sign in", "/sign-in"]]],
  ["Company", [["About", "/about"], ["Contact", "/contact"], ["Preview privacy", "/privacy"]]],
];

function Footer() {
  return <footer className="site-footer">
    <div className="shell">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Surgical specimen handoff reconciliation for operating room and pathology teams.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerColumns.map(([title, links]) => <div key={title}>
            <h2>{title}</h2>
            <ul>{links.map(([label, path]) => <li key={path}><a href={siteHref(path)}>{label}</a></li>)}</ul>
          </div>)}
        </nav>
      </div>
      <div className="footer-bottom">
        <small>© {new Date().getFullYear()} SpecimenAlign</small>
        <a href={siteHref("/#top")}>Back to homepage <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>;
}

export function App() {
  const page = useRef(null);
  const [route, setRoute] = useState(readRoute);
  const product = products.find((item) => productPath(item) === route);
  const home = route === "/";
  const signIn = route === "/sign-in";
  useStoryMotion(page, route);

  useEffect(() => {
    if (window.location.protocol !== "file:") return;
    function followLocalRoute() { setRoute(readRoute()); }
    window.addEventListener("hashchange", followLocalRoute);
    return () => window.removeEventListener("hashchange", followLocalRoute);
  }, []);

  useEffect(() => {
    document.title = home
      ? "SpecimenAlign — Surgical specimen handoff reconciliation"
      : (product?.name ?? sitePages[route]?.[0] ?? "Page unavailable") + " — SpecimenAlign";
    const anchor = document.getElementById(window.location.hash.slice(1));
    const frame = requestAnimationFrame(() => {
      if (anchor) anchor.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [route, home, product]);

  let content = <CompanyPage route={route} />;
  if (home) content = <HomePage />;
  else if (product) content = <ProductPage product={product} />;
  else if (signIn) content = <SignInPage />;

  return <div id="top" ref={page}>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header route={route} />
    <div className="story-progress" data-story-progress aria-hidden="true" />
    <main id="main" key={route}>{content}</main>
    <Footer />
  </div>;
}
