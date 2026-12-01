import { siteHref } from "./content.js";

export function Announcement() {
  return <a className="funding-announcement" href={siteHref("/news/funding")}>
    <time dateTime="2026-04-28">28. 4. 2026</time>
    <span>SpecimenAlign raises USD 550,000 from RedQueen Fund</span>
    <strong>Read the announcement →</strong>
  </a>;
}

export function CompanyDetails() {
  return <div className="company-details">
    <address>Šimůnkova 1593/8<br />182 00  Praha<br />CZECHIA</address>
    <span aria-disabled="true">hello@specimenalign.com</span>
  </div>;
}
