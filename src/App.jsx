import { HomeTeam, TeamPage } from './Team';
import { CompanyDetails } from "./Announcement.jsx";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@phosphor-icons/react";
import { CompanyPage } from "./CompanyPages.jsx";
import { Brand, Header } from "./Header.jsx";
import { HomeAtlas } from "./HomeAtlas.jsx";
import { ProductPage, SignInPage } from "./Pages.jsx";
import { Comparison, Review } from "./Review.jsx";
import { sceneArt } from "./Scenes.jsx";
import { Closing, FAQ, PilotCards, ProductGrid, Roles, SectionHeading, SourceCards } from "./Stories.jsx";
import { productPath, products, readRoute, siteHref, sitePages } from "./content.js";
import { useStoryMotion } from "./motion.js";

function ChapterFrame({ tone, children }) {
  return <div className={"chapter-frame frame-" + tone}>
    {children}
  </div>;
}

function HomePage() {
  return <>
    <HomeAtlas />
    <ChapterFrame tone="records">
      <section className="shell page-split home-problem" id="problem" aria-labelledby="home-problem-title">
        <div className="split-copy" data-reveal="left">
          <p className="section-label">The problem</p>
          <h2 id="home-problem-title">A handoff can have three versions.</h2>
          <p>The operating room documents what it sends. Transport records what moves. The lab records what arrives. When one identifier differs, staff have to track down the original records before they can close the case.</p>
          <a className="text-link" href={siteHref("/problem")}>See where handoffs break down <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="home-record-scene">
          <img src={sceneArt["case-capture"].src} width="1200" height="800" loading="lazy" alt="" aria-hidden="true" data-reveal="up" />
          <SourceCards />
        </div>
      </section>
    </ChapterFrame>
    <section className="shell home-chapter" id="products" aria-labelledby="home-products-title">
      <SectionHeading id="home-products-title" label="Products" title="From capture to closure.">
        Four products carry the expected specimen list, source evidence, review decisions, and sign-off through one case.
      </SectionHeading>
      <ProductGrid dimensional />
      <div className="section-actions"><a className="button button-outline" href={siteHref("/products")}>Explore all products</a></div>
    </section>
    <ChapterFrame tone="evidence">
      <Comparison />
      <Review />
    </ChapterFrame>
    <section className="shell home-chapter" id="solutions" aria-labelledby="home-solutions-title">
      <SectionHeading id="home-solutions-title" label="Solutions" title="One handoff, three perspectives.">
        Explore what each team needs to see and do as the case moves from the operating room to pathology.
      </SectionHeading>
      <div className="home-roles-scene">
        <img src={sceneArt.staff.src} alt={sceneArt.staff.alt} loading="lazy" data-reveal="left" />
        <Roles />
      </div>
      <div className="section-actions">
        <a className="text-link" href={siteHref("/solutions")}>Explore solutions by role <ArrowRight size={16} aria-hidden="true" /></a>
        <a className="text-link" href={siteHref("/trust")}>Understand deployment and access <ArrowRight size={16} aria-hidden="true" /></a>
      </div>
    </section>
    <ChapterFrame tone="pilot">
      <section className="shell" id="pilot" aria-labelledby="home-pricing-title">
        <div className="home-pilot-scene">
          <div className="split-copy" data-reveal="left">
            <p className="section-label">Pricing</p>
            <h2 id="home-pricing-title">Start with one service.</h2>
            <p>Evaluate 100 authorized retrospective handoffs with one OR service and its receiving lab before expanding.</p>
          </div>
          <img src={sceneArt.pricing.src} width="1200" height="800" alt={sceneArt.pricing.alt} loading="lazy" data-reveal="right" />
        </div>
        <PilotCards compact />
      </section>
    </ChapterFrame>
    <section className="shell home-chapter faq-section" id="faq" aria-labelledby="home-faq-title">
      <SectionHeading id="home-faq-title" title="Questions before you start" />
      <FAQ />
    </section>
    <HomeTeam />
    <section className="shell home-chapter" id="contact" aria-label="Contact SpecimenAlign"><Closing showHandoff /></section>
  </>;
}

const footerColumns = [
  ["Products", products.map((product) => [product.name, productPath(product)])],
  ["Explore", [["Platform", "/platform"], ["The problem", "/problem"], ["Solutions", "/solutions"], ["Deployment & data", "/trust"]]],
  ["Get started", [["Pricing", "/pricing"], ["Sample handoff", "/demo"], ["Request a demo", "/request-demo"], ["Sign in", "/sign-in"]]],
  ["Company", [["About", "/about"], ["Team", "/team"], ["News", "/news/funding"], ["Contact", "/contact"], ["Preview privacy", "/privacy"]]],
];

function Footer() {
  return <footer className="site-footer">
    <img className="footer-impression" src="/images/specimenalign-mark-white.svg" width="296" height="296" loading="lazy" alt="" aria-hidden="true" />
    <div className="shell footer-content">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand reverse />
          <CompanyDetails />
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
  else if (route === "/team") content = <TeamPage />;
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
