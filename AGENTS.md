# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

The approved SpecimenAlign design uses the Twin Impression logo and favicon with the Pathology Atlas direction. Keep a white canvas, forest green actions, pastel map accents, centered Newsreader headline, Instrument Sans for interface text and the wide watercolor pathway below the hero actions. Use Lenis with GSAP ScrollTrigger for staged and reversible reveals and provide complete still states for reduced motion. Keep the public sample fictional. The reviewer must explicitly record a decision and complete a separate sign-off action before the sample closes.

Use pure white for the main page and header. Keep the dimensional Pathology Atlas grounded in mint, blue and sand. Use smooth, unpatterned tonal surfaces for chapters and hero illustrations. Apply consistent editorial gutters, clear type hierarchy, and restrained shadows and hover motion. Use deep forest with the white Twin Impression logo in the footer. Maintain dedicated product, problem, solutions, platform, pricing, deployment, company, contact, demo, and sign-in pages. Give the public navigation and footer direct links to those routes.

Use the same dimensional illustration style on interior pages, with a distinct hero for each product and functional hero visuals for pricing and workspace access. Keep the white reading surfaces and let the tinted stages frame the work being explained. Respect reduced-motion settings on every page.

Ground section backgrounds in the pathology illustrations and tonal accents. Give each CTA group a clear primary action, use verb-led labels, and describe preview-only actions accurately.
