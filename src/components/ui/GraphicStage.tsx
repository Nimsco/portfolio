"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePlayback } from "@/components/ui/MotionPlayback";

const ArtScene = dynamic(() => import("@/components/three/ArtScene"), { ssr: false, loading: () => null });

export function GraphicStage({ variant, className = "", fallback }: { variant: string; className?: string; fallback: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [mobile, setMobile] = useState(false);
  const reduced = useReducedMotion();
  const { paused } = usePlayback();
  useEffect(() => {
    const query = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!ref.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setReady(false);
    }, { rootMargin: "100px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`graphic-stage ${className}`} aria-hidden="true" data-ready={ready && visible}>
      <div className="graphic-fallback">{fallback}</div>
      {visible ? <div className="graphic-canvas"><ArtScene variant={variant} mobile={mobile} paused={Boolean(paused || reduced)} onReady={() => setReady(true)} /></div> : null}
    </div>
  );
}
