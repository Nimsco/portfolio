"use client";

import { useId } from "react";
import { usePlayback } from "@/components/ui/MotionPlayback";
import type { ReactNode } from "react";

export function IllustratedStage({ variant, className = "", fallback }: { variant: string; className?: string; fallback: ReactNode }) {
  const id = useId().replace(/:/g, "");
  const { paused } = usePlayback();
  return <div className={`graphic-stage illustrated-stage ${className}`} aria-hidden="true" data-paused={paused}>
    <svg className="illustrated-art" viewBox="0 0 300 200" fill="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#b9d0ff" /><stop offset="1" stopColor="#31559e" />
        </linearGradient>
      </defs>
      {variant === "showgraphy" ? <g className="art-film">
        {[0,1,2,3].map(i => <g key={i} transform={`translate(${28+i*52} ${70-i*8})`}>
          <path d="M0 0l48-10v64L0 64Z" fill={`url(#${id})`} stroke="#a9c4ff" />
          <path d="M5 8l38-8v42L5 50Z" fill="#142644" />
          {[0,1,2,3].map(n => <path key={n} d={`M${5+n*11} 1v5m0 47v5`} stroke="#d0ddff" strokeWidth="3" />)}
        </g>)}
      </g> : variant === "neforum" ? <g>
        {[0,1,2].map(i => <g key={i} className="art-message" style={{animationDelay: `${i*0.6}s`}} transform={`translate(${35+i*61} ${78-i*17})`}>
          <path d="M0 0l83-13v48L19 45 0 57Z" fill={`url(#${id})`} stroke="#b9d0ff" />
          {[0,1,2].map(n => <circle key={n} cx={19+n*20} cy={21-n*3} r="4" fill="#172b50" />)}
        </g>)}
      </g> : variant === "skills-title" ? <g className="art-graph" stroke="#92b3ff" strokeWidth="2">
        <path d="M40 140 95 53 151 121 210 42 260 94 M40 140 151 121 260 94 M95 53 210 42" />
        {[[40,140],[95,53],[151,121],[210,42],[260,94]].map(([x,y]) => <path key={x} d={`M${x} ${y-9}l9 9-9 9-9-9Z`} fill="#547dd1" />)}
      </g> : variant === "experience-title" ? <g>
        {[0,1,2,3].map(i => <path key={i} className="art-layer" style={{animationDelay: `${i*0.35}s`}} d={`M${45+i*8} ${126-i*23}l100-43 104 40-100 44Z`} fill={`url(#${id})`} stroke="#aac4ff" />)}
      </g> : variant === "contact-title" ? <g className="art-mail" stroke="#aac4ff">
        <path d="M45 72l112-30 99 48-112 35Z" fill={`url(#${id})`} />
        <path d="M45 72v37l99 52 112-34V90l-112 35v36 M45 72l99 53 112-35" />
        <path d="M105 48l48-16 43 17" strokeWidth="3" />
      </g> : variant === "profiles-title" ? <g className="art-graph" stroke="#9dbaff" strokeWidth="2">
        <path d="M48 105 132 43 238 91 168 151Z M48 105l120 46-36-108 106 48" />
        {[[48,105],[132,43],[238,91],[168,151]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="9" fill="#547dd1" />)}
      </g> : <g className="art-prism" stroke="#aac4ff">
        <path d="M70 80l80-42 80 42-80 43Z" fill={`url(#${id})`} />
        <path d="M70 80v46l80 43 80-43V80l-80 43v46" fill="#284777" />
        <path d="M70 102l80 43 80-43 M110 59l80 43v46" />
      </g>}
    </svg>
    <div className="illustrated-fallback">{fallback}</div>
  </div>;
}

