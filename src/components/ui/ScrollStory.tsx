"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { PlaybackContext } from "@/components/ui/MotionPlayback";
import { motion, useReducedMotion, useScroll } from "motion/react";

export function ScrollStory({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const element = root.current;
    if (!element || paused) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".section-heading, .about-layout, .skill-row, .certification-strip, .timeline-entry, .contact-section .page-shell").forEach((node) => {
            gsap.fromTo(node, { y: 24 }, {
              y: 0, duration: 0.7, ease: "power2.out",
              scrollTrigger: { trigger: node, start: "top 94%", once: true },
            });
          });
          gsap.utils.toArray<HTMLElement>(".project-study, .project-thumbnail").forEach((node) => {
            gsap.fromTo(node, { clipPath: "inset(0 0 12% 0)" }, {
              clipPath: "inset(0 0 0% 0)", ease: "none",
              scrollTrigger: { trigger: node, start: "top 95%", end: "top 45%", scrub: 0.6 },
            });
          });
          gsap.utils.toArray<SVGSVGElement>(".section-art").forEach((art) => {
            const section = art.closest("section");
            if (!section) return;
            const lines = art.querySelectorAll("path, ellipse");
            gsap.fromTo(lines, { strokeDasharray: 1, strokeDashoffset: 1 }, {
              strokeDashoffset: 0, duration: 1.1, stagger: 0.045, ease: "power2.inOut",
              scrollTrigger: { trigger: section, start: "top 85%", once: true },
            });
            gsap.to(art, {
              rotation: 16, scale: 1.12, transformOrigin: "center", ease: "none",
              scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
            });
          });
          gsap.utils.toArray<HTMLElement>(".section-heading h2, .contact-section h2").forEach((heading, index) => {
            gsap.fromTo(heading, { clipPath: index % 2 ? "inset(0 100% 0 0)" : "inset(0 0 100% 0)", y: index % 2 ? 0 : 28 }, {
              clipPath: "inset(0 0 0% 0)", y: 0, duration: 0.85, ease: "power3.out", immediateRender: false,
              scrollTrigger: { trigger: heading, start: "top 92%", once: true },
            });
          });
          gsap.utils.toArray<HTMLElement>(".project-details, .certification-strip, .experience-timeline").forEach((group) => {
            const items = group.querySelectorAll<HTMLElement>("h3, p, li, .project-availability, .timeline-entry");
            gsap.fromTo(items, { y: 12, x: -8 }, {
              x: 0, y: 0, duration: 0.55, stagger: 0.045, ease: "power2.out", immediateRender: false,
              scrollTrigger: { trigger: group, start: "top 92%", once: true },
            });
          });
          gsap.utils.toArray<HTMLElement>(".about-fact, .profile-list li, .contact-links a").forEach((node) => {
            gsap.fromTo(node, { x: 26, opacity: 0.45 }, {
              x: 0, opacity: 1, duration: 0.7, ease: "power2.out", immediateRender: false,
              scrollTrigger: { trigger: node, start: "top 94%", once: true },
            });
          });
          gsap.utils.toArray<HTMLElement>(".study-cube").forEach((cube) => {
            gsap.to(cube, { rotationZ: 12, ease: "none", scrollTrigger: {
              trigger: cube, start: "top bottom", end: "bottom top", scrub: 0.8,
            } });
          });
        }, element);
        return () => context.revert();
      });
      media.add("(min-width: 1000px) and (prefers-reduced-motion: no-preference)", () => {
        const context = gsap.context(() => {
          const first = element.querySelector<HTMLElement>(".project-row-showgraphy");
          const next = element.querySelector<HTMLElement>(".project-row-neforum");
          if (!first || !next) return;
          gsap.to(first, {
            scale: 0.97, transformOrigin: "center top", ease: "none",
            scrollTrigger: { trigger: next, start: "top 85%", end: "top 35%", scrub: 0.7 },
          });
        }, element);
        return () => context.revert();
      });
      cleanup = () => media.revert();
    }).catch(() => { /* Content remains visible if motion cannot load. */ });
    return () => { disposed = true; cleanup?.(); };
  }, [paused]);
  return <PlaybackContext.Provider value={{ paused, setPaused }}><div ref={root} data-motion={paused ? "paused" : "playing"}>
    <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleY: paused || reduced ? 0 : scrollYProgress }} />
    <motion.div className="scroll-progress scroll-progress-mobile" aria-hidden="true" style={{ scaleX: paused || reduced ? 0 : scrollYProgress }} />
    {children}
  </div></PlaybackContext.Provider>;
}
