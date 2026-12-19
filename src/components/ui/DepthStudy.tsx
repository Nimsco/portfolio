"use client";

import { useRef, type ReactNode, type PointerEvent } from "react";
import { usePlayback } from "@/components/ui/MotionPlayback";

export function DepthStudy({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { paused } = usePlayback();
  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (paused || event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    ref.current?.style.setProperty("--tilt-x", `${-y * 9}deg`);
    ref.current?.style.setProperty("--tilt-y", `${x * 9}deg`);
  }
  function reset() {
    ref.current?.style.setProperty("--tilt-x", "0deg");
    ref.current?.style.setProperty("--tilt-y", "0deg");
  }
  return <div ref={ref} className="depth-study" onPointerMove={tilt} onPointerLeave={reset}>{children}</div>;
}
