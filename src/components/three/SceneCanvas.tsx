"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { HeroScene } from "@/components/three/HeroScene";

function StaticFallback() {
  return <div className="scene-static-fallback" aria-hidden="true"><span /></div>;
}

export default function SceneCanvas({ mobile, reducedMotion }: { mobile: boolean; reducedMotion: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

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
      <Canvas
        camera={{ position: [0, 0, 5.3], fov: 39 }}
        dpr={mobile ? 1 : [1, 1.35]}
        frameloop={inView && !reducedMotion ? "always" : "demand"}
        gl={{ alpha: true, antialias: !mobile, powerPreference: "low-power" }}
        fallback={<StaticFallback />}
      >
        <Suspense fallback={null}>
          <HeroScene mobile={mobile} reducedMotion={reducedMotion} />
        </Suspense>
      </Canvas>
    </div>
  );
}
