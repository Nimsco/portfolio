"use client";

import { Canvas } from "@react-three/fiber";
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { HeroScene } from "@/components/three/HeroScene";

function StaticFallback({ turn = 0 }: { turn?: number }) {
  return <div className="scene-static-fallback" aria-hidden="true">
    <svg viewBox="0 0 400 400" fill="none">
      <defs>
        <linearGradient id="hero-facet" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#adc6ff" /><stop offset="1" stopColor="#294b9e" />
        </linearGradient>
      </defs>
      <g className="fallback-orbits" stroke="#789dff" strokeWidth="1.2">
        <ellipse cx="200" cy="200" rx="160" ry="65" transform="rotate(-27 200 200)" />
        <ellipse cx="200" cy="200" rx="142" ry="76" transform="rotate(48 200 200)" stroke="#a582ff" />
      </g>
      <g className="fallback-core" style={{ rotate: `${turn * 180 / Math.PI}deg` }} stroke="#abc4ff" strokeWidth="1">
        <path d="M200 72 302 139 280 261 200 325 101 252 91 143Z" fill="url(#hero-facet)" />
        <path d="m200 72 29 100 73-33-22 122-51-89-29 153-99-73 128-80-138-29 109-71Z" fill="#3156a5" />
        <path d="m91 143 110 58 101-62 M201 201l-1 124 M229 172l51 89" fill="none" />
      </g>
      <g className="fallback-shards" fill="#92b1ff">
        <path d="m52 130 13 14-13 17-12-16Z M339 230l12 13-12 17-10-16Z M292 65l8 10-8 12-8-11Z" />
      </g>
    </svg>
  </div>;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <StaticFallback /> : this.props.children; }
}

export default function SceneCanvas({ mobile, reducedMotion, turn }: { mobile: boolean; reducedMotion: boolean; turn: number }) {
  const container = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const canvas = document.createElement("canvas");
      try {
        const context = canvas.getContext("webgl2");
        if (context) {
          context.getExtension("WEBGL_lose_context")?.loseContext();
          setSupported(true);
        }
      } catch { /* Keep the static artwork when graphics are blocked. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const canvas = container.current?.querySelector("canvas");
    if (!canvas) return;
    const lost = () => setSupported(false);
    canvas.addEventListener("webglcontextlost", lost);
    return () => canvas.removeEventListener("webglcontextlost", lost);
  }, [supported]);

  useEffect(() => {
    const element = container.current;
    if (!element || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="scene-canvas" ref={container} role="img" aria-label="A faceted metallic object inside two fine blue and violet orbital rings">
      {supported && inView ? <SceneBoundary><Canvas
        camera={{ position: [0, 0, 5.3], fov: 39 }}
        dpr={mobile ? 1 : [1, 1.35]}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power" }}
        fallback={<StaticFallback />}
      >
        <Suspense fallback={null}>
          <HeroScene mobile={mobile} reducedMotion={reducedMotion} turn={turn} />
        </Suspense>
      </Canvas></SceneBoundary> : <StaticFallback turn={turn} />}
    </div>
  );
}
