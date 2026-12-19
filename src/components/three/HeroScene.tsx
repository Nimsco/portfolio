"use client";

import { FloatingObject } from "@/components/three/FloatingObject";

export function HeroScene({ mobile, reducedMotion, turn }: { mobile: boolean; reducedMotion: boolean; turn: number }) {
  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3.2, 3.6, 4.5]} intensity={2} color="#e6edff" />
      <pointLight position={[-3.2, -1.1, 1.4]} intensity={18} distance={8} color="#4f78ff" />
      <pointLight position={[2.2, 1.8, -1.5]} intensity={10} distance={7} color="#875dff" />
      <FloatingObject mobile={mobile} reducedMotion={reducedMotion} turn={turn} />
    </>
  );
}
