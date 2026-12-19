import { GraphicStage } from "@/components/ui/GraphicStage";

export function SectionArtwork({ variant }: { variant: string }) {
  const rings = variant === "about-title" || variant === "profiles-title";
  const waves = variant === "skills-title" || variant === "contact-title";
  const fallback = (
    <svg className="section-art" viewBox="0 0 220 150" fill="none" aria-hidden="true" focusable="false">
      {rings ? Array.from({ length: 7 }, (_, index) => (
        <ellipse key={index} pathLength={1} cx="110" cy="75" rx={28 + index * 12} ry={15 + index * 7} transform={`rotate(${index * 13 - 36} 110 75)`} />
      )) : waves ? Array.from({ length: 9 }, (_, index) => (
        <path key={index} pathLength={1} d={`M 8 ${28 + index * 11} C 56 ${-12 + index * 11}, 120 ${100 + index * 5}, 212 ${22 + index * 11}`} />
      )) : Array.from({ length: 9 }, (_, index) => (
        <path key={index} pathLength={1} d={`M ${18 + index * 13} 126 L ${82 + index * 13} 24 L ${130 + index * 8} 126 Z`} />
      ))}
    </svg>
  );
  return <GraphicStage variant={variant} className="section-graphic" fallback={fallback} />;
}
