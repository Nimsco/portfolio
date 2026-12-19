"use client";

import { useState } from "react";

export function SkillOrbit() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="skill-orbit" data-paused={paused}>
      <div className="skill-orbit-art" aria-hidden="true">
        <div className="skill-orbit-core"><span>JS</span><i /><b /></div>
        <span className="skill-orbit-track track-one" />
        <span className="skill-orbit-track track-two" />
        <span className="orbit-label orbit-react">React</span>
        <span className="orbit-label orbit-ts">TypeScript</span>
        <span className="orbit-label orbit-node">Node.js</span>
      </div>
      <button type="button" className="orbit-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
        {paused ? "Resume orbit" : "Pause orbit"}
      </button>
    </div>
  );
}
