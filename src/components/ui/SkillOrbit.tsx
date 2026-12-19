"use client";

import { GraphicStage } from "@/components/ui/GraphicStage";
import { usePlayback } from "@/components/ui/MotionPlayback";
import { motion } from "motion/react";

export function SkillOrbit() {
  const { paused, setPaused } = usePlayback();
  return (
    <div className="skill-orbit">
      <GraphicStage variant="skills-title" className="skill-graphic" fallback={
        <svg viewBox="0 0 300 150" fill="none" className="skill-fallback">
          <ellipse cx="150" cy="75" rx="108" ry="42" transform="rotate(-18 150 75)" />
          <ellipse cx="150" cy="75" rx="108" ry="42" transform="rotate(23 150 75)" />
          <path d="M150 35 L190 56 L190 96 L150 117 L110 96 L110 56 Z M110 56 L150 77 L190 56 M150 77 V117" />
        </svg>
      } />
      <div className="skill-orbit-legend" aria-label="Technologies illustrated">
        {["React", "TypeScript", "Node.js"].map((name) => (
          <motion.span key={name} whileHover={paused ? undefined : { y: -3 }} transition={{ type: "spring", stiffness: 320, damping: 22 }}>{name}</motion.span>
        ))}
      </div>
      <button type="button" className="orbit-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        {paused ? "Resume animations" : "Pause animations"}
      </button>
    </div>
  );
}
