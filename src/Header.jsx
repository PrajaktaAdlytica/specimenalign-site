import { useEffect, useRef, useState } from "react";
import { ArrowRight, CaretDown, List, X } from "@phosphor-icons/react";
import { demoHref, productPath, products, siteHref } from "./content.js";

const navigation = [
  ["Platform", "/platform"], ["The problem", "/problem"],
  ["Solutions", "/solutions"], ["Pricing", "/pricing"],
];

const company = [
  ["About SpecimenAlign", "/about", "Who we’re building for"],
  ["Deployment & data", "/trust", "Records, access, and staff review"],
  ["Contact", "/contact", "Product, pilot, and workspace enquiries"],
];

export function Brand({ reverse = false }) {
  return <a href={siteHref("/#top")} className="brand" aria-label="SpecimenAlign home">
    <img src={reverse ? "/images/specimenalign-logo-white.svg" : "/images/specimenalign-logo.svg"}
      width="1309" height="221" alt="" />
  </a>;
}

function ProductPanel({ close, route }) {
  return <>
    <div className="mega-products">
      <div className="mega-heading"><p>Products</p><a href={siteHref("/products")} onClick={close}>View all products <ArrowRight size={15} aria-hidden="true" /></a></div>
      <div className="mega-grid">
        {products.map((product) => {
          const path = productPath(product);
          return <a className="mega-product" href={siteHref(path)} aria-current={route === path ? "page" : undefined} key={path} onClick={close}>
            <span className="mega-thumb"><img src={product.image} width="464" height="298" loading="lazy" alt="" /></span>
            <span><strong>{product.name}</strong><small>{product.summary}</small></span>
          </a>;
        })}
      </div>
    </div>
    <a className="mega-feature" href={siteHref("/demo")} onClick={close}>
      <img src="/images/atlas-stage.webp" width="1740" height="580" loading="lazy" alt="" />
      <span className="mega-feature-copy"><strong>See a sample handoff</strong>
        <span>Follow a fictional case from the OR list to staff sign-off.</span>
        <span className="mega-feature-link">Explore the case <ArrowRight size={15} aria-hidden="true" /></span>
      </span>
    </a>
  </>;
}

export function Header({ route }) {
  const header = useRef(null);
  const [open, setOpen] = useState(null);
  const closeMenus = () => setOpen(null);

  useEffect(() => {
    if (!open) return;
    function dismiss(event) {
      if (event.type === "pointerdown" && header.current?.contains(event.target)) return;
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        event.preventDefault();
        header.current?.querySelector('[aria-expanded="true"]')?.focus();
      }
      setOpen(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, [open]);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 1024px)");
    const closeOnResize = () => setOpen(null);
    mobile.addEventListener("change", closeOnResize);
    return () => mobile.removeEventListener("change", closeOnResize);
  }, []);

  function toggle(menu) {
    setOpen((active) => active === menu ? null : menu);
  }

  function closeOnBlur(event) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus();
  }

  function navLink([label, path]) {
    return <a href={siteHref(path)} key={path} aria-current={route === path ? "page" : undefined} onClick={closeMenus}>{label}</a>;
  }

  return <header className="site-header" ref={header}>
    <div className="shell header-inner">
      <Brand />
      <nav className="desktop-nav" aria-label="Main navigation">
        <div className="nav-disclosure" onBlur={closeOnBlur}>
          <button className="nav-trigger" type="button" aria-expanded={open === "products"} aria-controls="products-menu"
            data-current={route.startsWith("/products") || undefined} onClick={() => toggle("products")}>
            Products <CaretDown size={13} aria-hidden="true" />
          </button>
          <div className="mega-panel" id="products-menu" hidden={open !== "products"}>
            <ProductPanel close={closeMenus} route={route} />
          </div>
        </div>
        {navigation.map(navLink)}
        <div className="nav-disclosure nav-company" onBlur={closeOnBlur}>
          <button className="nav-trigger" type="button" aria-expanded={open === "company"} aria-controls="company-menu"
            data-current={company.some(([, path]) => path === route) || undefined} onClick={() => toggle("company")}>
            Company <CaretDown size={13} aria-hidden="true" />
          </button>
          <div className="company-panel" id="company-menu" hidden={open !== "company"}>
            {company.map(([label, path, summary]) => <a key={path} href={siteHref(path)}
              aria-current={route === path ? "page" : undefined} onClick={closeMenus}>
              <span><strong>{label}</strong><small>{summary}</small></span><ArrowRight size={15} aria-hidden="true" />
            </a>)}
          </div>
        </div>
      </nav>
      <div className="header-actions">
        <a className="text-button sign-in" href={siteHref("/sign-in")} aria-current={route === "/sign-in" ? "page" : undefined}>Sign in</a>
        <a className="button" href={demoHref()}>Request a demo</a>
      </div>
      <div className="mobile-nav" onBlur={closeOnBlur}>
        <button className="mobile-trigger" type="button" aria-label={open === "mobile" ? "Close menu" : "Open menu"}
          aria-expanded={open === "mobile"} aria-controls="mobile-menu" onClick={() => toggle("mobile")}>
          {open === "mobile" ? <X size={24} aria-hidden="true" /> : <List size={24} aria-hidden="true" />}
        </button>
        <nav className="mobile-panel" id="mobile-menu" aria-label="Mobile navigation" hidden={open !== "mobile"} data-lenis-prevent>
          <div className="mobile-groups">
            <div><p>Products</p>{products.map((product) => navLink([product.name, productPath(product)]))}</div>
            <div><p>Explore</p>{[...navigation, ["Sample handoff", "/demo"]].map(navLink)}</div>
          </div>
          <div className="mobile-company">{company.map(navLink)}</div>
          <a className="button" href={demoHref()} onClick={closeMenus}>Request a demo</a>
        </nav>
      </div>
    </div>
  </header>;
}
