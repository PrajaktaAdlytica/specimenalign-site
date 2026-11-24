import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

function reveal(trigger, start = "top 96%", end = "top 58%") {
  return { trigger, start, end: "clamp(" + end + ")", scrub: true };
}

function atlasIntro(root) {
  if (location.hash && !["#/", "#top", "#main"].includes(location.hash)) return;
  const find = (name) => root.querySelectorAll("[data-" + name + "]");
  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  timeline
    .from(find("hero-line"), { yPercent: 105, opacity: 0.25, duration: 0.82, stagger: 0.1 }, 0)
    .from(find("hero-copy"), { y: 16, opacity: 0, duration: 0.55, stagger: 0.09 }, 0.34)
    .fromTo(find("atlas-art"), { clipPath: "inset(0 50% 0 50% round 18px)", opacity: 0.2 },
      { clipPath: "inset(0 0% 0 0% round 18px)", opacity: 1, duration: 0.88, clearProps: "clipPath" }, 0.18)
    .from(find("atlas-label"), { opacity: 0, y: -12, duration: 0.38, stagger: 0.09 }, 0.55)
    .from(find("atlas-route"), { scaleX: 0, transformOrigin: "left center", duration: 0.48, stagger: 0.22 }, 0.62)
    .from(find("atlas-pin"), { opacity: 0, scale: 0.55, duration: 0.34, stagger: 0.13 }, 0.71)
    .from(find("atlas-stem"), { scaleY: 0, transformOrigin: "top center", duration: 0.31, stagger: 0.12 }, 0.79)
    .from(find("atlas-card"), { opacity: 0, y: 16, duration: 0.42, stagger: 0.12 }, 0.84)
    .from(find("atlas-conflict"), { opacity: 0, y: -8, duration: 0.31 }, 1.21);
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

      if (root.querySelector("[data-hero-line]")) atlasIntro(root);

      root.querySelectorAll("[data-reveal]").forEach((element) => {
        const direction = element.dataset.reveal;
        const x = conditions.wide ? (direction === "left" ? -42 : direction === "right" ? 42 : 0) : 0;
        const y = x ? 0 : direction === "down" ? -22 : 28;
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
