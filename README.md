# SpecimenAlign Pathology Atlas website

An interactive marketing website for surgical specimen handoff reconciliation. The centered Pathology Atlas hero and illustrated product chapters use the approved Twin Impression identity, Newsreader, Instrument Sans, Lenis, and GSAP ScrollTrigger. Dedicated pages cover the four products, the platform, the problem, hospital roles, the sample handoff, pricing, deployment, the company, contact, demo request, and sign-in.

## Run

Use Node 20.19+ or Node 22.12+.

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

`npm run build` creates the static production site in `dist/client`, including HTML entry points for all routes. `npm run test:review` checks both review paths. `npm run test:sites` checks the included static worker build and routing.

After the build, `node scripts/build-offline.mjs prototype.html` creates a self-contained preview that can be opened from the filesystem.

## What to try

Open **Try the sample handoff**. Select one of the three fictional specimen IDs and compare the original transfer and receipt records. Assign the discrepancy to pathology receiving and request evidence to see the open case. View the corrected fictional receipt, record the review decision, and select **Simulate staff sign-off** to see the closed report.

The site uses synthetic records and browser-local interaction state. The request form previews the intake experience and sign-in previews hospital SSO. Both use local state.

The visual source is the approved Pathology Atlas mockup with the brighter background. The project includes the isolated map and card artwork, the brand mark and downloadable font licenses.
