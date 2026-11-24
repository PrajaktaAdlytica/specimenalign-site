import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

function reveal(trigger, start = "top 96%", end = "top 58%") {
  return { trigger, start, end: "clamp(" + end + ")", scrub: true };
}

function atlasIntro(root, wide) {
  if (location.hash && !["#/", "#top", "#main"].includes(location.hash)) return;
  const find = (name) => root.querySelectorAll("[data-" + name + "]");
  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  timeline
    .from(find("hero-line"), { yPercent: 106, opacity: 0.2, duration: 0.9, stagger: 0.14 }, 0)
    .from(find("hero-copy"), { y: 18, opacity: 0, duration: 0.52, stagger: 0.12 }, 0.26)
    .fromTo(find("atlas-model"),
      { y: 44, scale: 1.058, clipPath: "inset(24% 8% 15% 8% round 16px)", opacity: 0.16 },
      { y: 0, scale: 1, clipPath: "inset(0 0 0 0 round 16px)", opacity: 1, duration: 1.16, clearProps: "clipPath" },
      0.28)
    .from(root.querySelector(".atlas-path-edge"), { opacity: 0, duration: 0.68 }, 0.83)
    .from(find("atlas-match-window"), { attr: { width: 0 }, duration: 0.68, ease: "power2.inOut" }, 0.84)
    .from(find("atlas-issue-window"), { attr: { width: 0 }, duration: 0.48, ease: "power2.inOut" }, 1.33)
    .from(find("atlas-node"), { opacity: 0, duration: 0.26, stagger: 0.25 }, 0.92)
    .from(find("atlas-evidence"), {
      opacity: 0, y: 28, x: wide ? (index) => (index - 1) * 23 : 0, duration: 0.56, stagger: 0.15,
    }, 1.04);
}

function interiorMotion(hero, wide) {
  const art = hero.querySelectorAll("[data-interior-art]");
  const panels = hero.querySelectorAll("[data-interior-panel]");
  if (!location.hash || location.hash.startsWith("#/")) {
    const sequence = gsap.timeline({ defaults: { ease: "power3.out" } });
    sequence
      .from(hero.querySelector("[data-interior-heading]"), { yPercent: 72, opacity: 0.28, duration: 0.83 }, 0)
      .from(hero.querySelectorAll("[data-interior-copy]"), { opacity: 0.25, y: 18, duration: 0.62, stagger: 0.085 }, 0.09);
    if (art.length) {
      sequence.fromTo(art,
        { opacity: 0.18, y: 30, scale: 1.035, clipPath: "inset(16% 4% 12% 4% round 12px)" },
        { opacity: 1, y: 0, scale: 1, clipPath: "inset(0 0 0 0 round 12px)", clearProps: "clipPath", duration: 0.97 },
        0.16);
    }
    if (panels.length) {
      sequence.from(panels, { opacity: 0.32, y: 23, x: wide ? 15 : 0, duration: 0.61 }, 0.38);
    }
  }
  const depth = hero.querySelector("[data-interior-depth]");
  if (depth && wide) {
    gsap.to(depth, { y: -23, ease: "none", scrollTrigger: {
      trigger: hero, start: "top 104px", end: "bottom 10%", scrub: 0.55,
    } });
  }
}

export function useStoryMotion(page, route) {
  useLayoutEffect(() => {
    const root = page.current;
    const media = gsap.matchMedia(root);

    media.add({
      motion: "(prefers-reduced-motion: no-preference)",
      wide: "(min-width: 780px)",
    }, ({ conditions }) => {
      if (!conditions.motion) return;
      const lenis = new Lenis({
        autoRaf: false, syncTouch: false, anchors: { duration: 0.9 }, stopInertiaOnNavigate: true,
      });
      const onTick = (time) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(onTick);
      let frame = 0;
      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      observer.observe(root);

      const atlas = root.querySelector("[data-atlas-scene]");
      if (atlas) {
        atlasIntro(root, conditions.wide);
        gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: {
          trigger: atlas, start: "top 38%", end: "bottom 12%", scrub: 0.62,
        } })
          .to(atlas.querySelector("[data-atlas-camera]"), { y: conditions.wide ? -43 : -9, scale: conditions.wide ? 1.025 : 1 }, 0)
          .to(atlas.querySelector("[data-atlas-depth]"), { y: conditions.wide ? -17 : -3 }, 0)
          .to(atlas.querySelector("[data-atlas-plane]"), { y: 22 }, 0);
      }
      root.querySelectorAll("[data-interior-hero]").forEach((hero) => interiorMotion(hero, conditions.wide));

      root.querySelectorAll("[data-chapter-plane]").forEach((plane) => {
        gsap.fromTo(plane, { yPercent: -6 }, { yPercent: 7, ease: "none", scrollTrigger: {
          trigger: plane.parentElement, start: "top bottom", end: "bottom top", scrub: true,
        } });
      });

      root.querySelectorAll("[data-reveal]").forEach((element) => {
        const direction = element.dataset.reveal;
        const x = conditions.wide ? (direction === "left" ? -48 : direction === "right" ? 48 : 0) : 0;
        const y = x ? 0 : direction === "down" ? -24 : 36;
        gsap.fromTo(element, { opacity: 0.25, x, y }, {
          opacity: 1, x: 0, y: 0, ease: "power1.out",
          scrollTrigger: reveal(element),
        });
      });

      root.querySelectorAll("[data-card-group]").forEach((group) => {
        const cards = group.querySelectorAll("[data-story-card]");
        if (conditions.wide) {
          gsap.fromTo(cards, { opacity: 0.25, y: 34 }, {
            opacity: 1, y: 0, stagger: 0.13, ease: "power1.out",
            scrollTrigger: reveal(group, "top 96%", "top 54%"),
          });
        } else {
          cards.forEach((card) => gsap.fromTo(card, { opacity: 0.45, y: 22 }, {
            opacity: 1, y: 0, ease: "power1.out",
            scrollTrigger: reveal(card, "top 98%", "top 74%"),
          }));
        }
      });

      root.querySelectorAll("[data-flow-connector]").forEach((line) => {
        gsap.fromTo(line, { scaleY: 0 }, {
          scaleY: 1, transformOrigin: "top center", ease: "none", scrollTrigger: reveal(line),
        });
      });

      const comparison = root.querySelector(".source-timeline");
      if (comparison) {
        gsap.timeline({ scrollTrigger: reveal(comparison, "top 93%", "top 47%") })
          .fromTo(comparison.querySelectorAll("[data-timeline-track]"),
            { "--track-progress": 0 }, { "--track-progress": 1, stagger: 0.16, duration: 0.78, ease: "none" })
          .fromTo(comparison.querySelectorAll("[data-record-hit]"),
            { opacity: 0.4, y: 8 }, { opacity: 1, y: 0, stagger: 0.16, duration: 0.55 }, 0.18);
      }

      gsap.fromTo("[data-story-progress]", { scaleX: 0 }, {
        scaleX: 1, ease: "none", scrollTrigger: { trigger: root, start: "top top", end: "bottom bottom", scrub: true },
      });

      return () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        gsap.ticker.remove(onTick);
        lenis.destroy();
      };
    });

    return () => media.revert();
  }, [page, route]);
}
