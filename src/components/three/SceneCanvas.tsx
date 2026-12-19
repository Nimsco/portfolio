"use client";

import { Canvas } from "@react-three/fiber";
import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { HeroScene } from "@/components/three/HeroScene";

function StaticFallback() {
  return <div className="scene-static-fallback" aria-hidden="true"><span /></div>;
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <StaticFallback /> : this.props.children; }
}

export default function SceneCanvas({ mobile, reducedMotion }: { mobile: boolean; reducedMotion: boolean }) {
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
          <HeroScene mobile={mobile} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas></SceneBoundary> : <StaticFallback />}
    </div>
  );
}
