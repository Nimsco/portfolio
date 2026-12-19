"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { usePlayback } from "@/components/ui/MotionPlayback";

type FieldKind = "about" | "skills" | "work" | "experience" | "profiles" | "contact";

function CubeField() {
  return <>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i * 30} ${i * -14})`}>
      <path d="M38 83 91 54 144 83 91 113Z M38 83v52l53 30 53-30V83 M91 113v52" />
    </g>)}
  </>;
}

function MotionTraces({ kind }: { kind: FieldKind }) {
  const paths = {
    about: "M-30 220 C180 220 120 40 350 70 S580 260 1030 95",
    skills: "M-30 200 L130 200 230 75 340 205 470 50 590 170 740 65 850 155 1030 95",
    work: "M-30 230 L190 160 410 195 630 100 820 145 1030 60",
    experience: "M-30 245 H180 V205 H340 V165 H500 V125 H660 V85 H820 V45 H1030",
    profiles: "M-30 180 L180 110 350 180 530 65 720 145 890 70 1030 105",
    contact: "M-30 210 C190 210 230 55 440 90 S700 230 1030 55",
  };
  return <div className={`section-traces traces-${kind}`} aria-hidden="true">
    <svg viewBox="0 0 1000 300" preserveAspectRatio="none" fill="none">
      {[0,1,2,3].map(i => <path key={i} d={paths[kind]} transform={`translate(0 ${i * 14})`} className="trace-line" />)}
      <path d={paths[kind]} className="trace-runner" pathLength="100" />
    </svg>
  </div>;
}

function FieldGeometry({ kind }: { kind: FieldKind }) {
  if (kind === "about") return <CubeField />;
  if (kind === "skills") return <>
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx="150" cy="105" rx={42 + i * 17} ry={19 + i * 8} transform={`rotate(${i * 22 - 55} 150 105)`} />)}
  </>;
  if (kind === "work") return <>
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${28 + i * 15} ${130 - i * 11}l110 -53 76 37 -110 53Z`} />)}
  </>;
  if (kind === "experience") return <>
    {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${i * 5} ${i * -19})`}>
      <path d="m38 139 98-48 105 48-98 49Z M38 139v9l105 49 98-49v-9 M143 188v9" />
    </g>)}
  </>;
  if (kind === "profiles") return <>
    <path d="m53 121 72-67 89 36-32 78-129-47 72-67 57 114 32-78-161 31" />
    {[[53,121],[125,54],[214,90],[182,168]].map(([x,y]) => <path key={`${x}-${y}`} d={`m${x} ${y-9} 9 9-9 9-9-9Z`} />)}
  </>;
  return <>
    <path d="m40 86 115-37 99 51-115 38Z M40 86v42l99 52 115-38v-42 M139 138v42 M40 86l99 52 115-38 M40 128l67-42 M254 142l-68-48" />
    {[0, 1, 2].map((i) => <path key={i} d={`M${91 + i * 15} ${58 - i * 11}q35-18 70-10`} />)}
  </>;
}

export function SectionField({ kind }: { kind: FieldKind }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { paused } = usePlayback();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-7, 7]);
  return <><MotionTraces kind={kind} /><div ref={ref} className={`section-field section-field-${kind}`} aria-hidden="true">
    <motion.svg viewBox="0 0 300 210" fill="none" style={reduced || paused ? undefined : { y, rotate }}>
      <g className="field-lines"><FieldGeometry kind={kind} /></g>
    </motion.svg>
  </div></>;
}
