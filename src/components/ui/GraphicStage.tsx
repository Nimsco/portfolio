"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { usePlayback } from "@/components/ui/MotionPlayback";
import { IllustratedStage } from "@/components/ui/IllustratedStage";
import { MotionDetails } from "@/components/ui/MotionDetails";

const ArtScene = dynamic(() => import("@/components/three/ArtScene"), { ssr: false });

export function GraphicStage({ variant, className = "", fallback }: { variant: string; className?: string; fallback: ReactNode }) {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [mobile, setMobile] = useState(false);
  const reduced = useReducedMotion();
  const { paused } = usePlayback();
  useEffect(() => {
    const query = matchMedia("(max-width: 760px), (pointer: coarse)");
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const stages = Array.from(document.querySelectorAll<HTMLElement>("[data-3d-stage]"));
        const center = innerHeight / 2;
        const nearest = stages.map(el => {
          const box = el.getBoundingClientRect();
          return { el, distance: box.bottom > 0 && box.top < innerHeight ? Math.abs(box.top + box.height / 2 - center) : Infinity };
        }).sort((a,b) => a.distance - b.distance)[0];
        const selected = Boolean(nearest && nearest.distance !== Infinity && nearest.el === ref.current);
        setActive(selected);
        if (!selected) setReady(false);
      });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  useEffect(() => {
    if (!active || !ready) return;
    const canvas = ref.current?.querySelector("canvas");
    const lost = () => { setBlocked(true); setReady(false); };
    canvas?.addEventListener("webglcontextlost", lost);
    return () => canvas?.removeEventListener("webglcontextlost", lost);
  }, [active, ready]);
  return <div ref={ref} data-3d-stage={id} className={`graphic-stage ${className}`} aria-hidden="true" data-ready={ready && active && !blocked}>
    <div className="stage-illustration"><IllustratedStage variant={variant} fallback={fallback} /></div>
    {active && !blocked ? <div className="graphic-canvas"><ArtScene variant={variant} mobile={mobile} paused={Boolean(paused || reduced)} onReady={() => setReady(true)} onFailure={() => setBlocked(true)} /></div> : null}
    <MotionDetails variant={variant} />
  </div>;
}
