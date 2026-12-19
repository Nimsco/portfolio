"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useState, type PointerEvent } from "react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { usePlayback } from "@/components/ui/MotionPlayback";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
  loading: () => <div className="scene-static-fallback" aria-hidden="true"><span /></div>,
});

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);
  const [turn, setTurn] = useState(0);
  const { paused: scenePaused, setPaused: setScenePaused } = usePlayback();
  const reduceMotion = Boolean(prefersReducedMotion);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px)");
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function updateSpotlight(event: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || scenePaused || event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--spot-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--spot-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-grid page-shell">
        <div className="hero-copy">
          <motion.p
            className="hero-availability"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span className="availability-dot" aria-hidden="true" />
            Open to entry-level opportunities
          </motion.p>
          <h1 id="hero-title">
            <motion.span
              className="hero-title-line"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              Build carefully.
            </motion.span>
            <motion.span
              className="hero-title-line hero-title-accent"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.58, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              Ship clearly.
            </motion.span>
          </h1>
          <motion.p
            className="hero-intro"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.28 }}
          >
            I’m {profile.name}, a computing graduate with hands-on quality assurance experience and a growing focus on full-stack web development.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={false}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.38 }}
          >
            <Button asChild>
              <a href="#work">View projects <ArrowRight size={15} aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="outline">
              <a href="#contact">Contact me <ArrowUpRight size={15} aria-hidden="true" /></a>
            </Button>
          </motion.div>
          <div className="hero-meta">
            <span>{profile.location}</span>
            <span className="hero-meta-divider" aria-hidden="true" />
            <span>Development · Quality assurance</span>
          </div>
        </div>
        <div
          className="hero-art"
          onPointerMove={updateSpotlight}
          onPointerLeave={(event) => {
            event.currentTarget.style.setProperty("--spot-x", "50%");
            event.currentTarget.style.setProperty("--spot-y", "50%");
          }}
        >
          <div className="art-grid" aria-hidden="true" />
          <div className="art-ring art-ring-one" aria-hidden="true" />
          <div className="art-ring art-ring-two" aria-hidden="true" />
          <div className="art-spotlight" aria-hidden="true" />
          <SceneCanvas mobile={isMobile} reducedMotion={reduceMotion || scenePaused} turn={turn} />
          <div className="scene-controls" aria-label="Rotate artwork">
            <button type="button" aria-label="Rotate artwork left" onClick={() => setTurn(value => value - Math.PI / 4)}>↶</button>
            <button type="button" aria-label="Rotate artwork right" onClick={() => setTurn(value => value + Math.PI / 4)}>↷</button>
          </div>
          <button
            className="scene-toggle"
            type="button"
            aria-label={scenePaused ? "Resume page animations" : "Pause page animations"}
            aria-pressed={scenePaused}
            onClick={() => setScenePaused((paused) => !paused)}
          >
            {scenePaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
            <span>{scenePaused ? "Resume" : "Pause"}</span>
          </button>
          <span className="art-index" aria-hidden="true">DIGITAL CRAFT · 3D STUDY</span>
        </div>
      </div>
    </section>
  );
}

