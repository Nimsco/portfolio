"use client";

export function MotionDetails({ variant }: { variant: string }) {
  const routes: Record<string, string> = {
    showgraphy: "M20 147 L88 163 166 139 278 150",
    neforum: "M25 131 Q90 170 150 128 T275 104",
    "skills-title": "M30 145 L95 53 151 121 210 42 270 94",
    "experience-title": "M36 151 L145 181 264 133",
    "contact-title": "M35 123 Q15 57 105 38 L218 30",
    "profiles-title": "M48 105 L132 43 238 91 168 151 48 105",
    "about-title": "M60 143 L150 182 240 135",
  };
  const route = routes[variant];
  if (!route) return null;
  return <svg className="motion-details" viewBox="0 0 300 200" fill="none" aria-hidden="true">
    <path d={route} pathLength="100" className="detail-guide" />
    <path d={route} pathLength="100" className="detail-packet" />
    {variant === "neforum" ? [0,1,2].map(i => <circle key={i} className="detail-ping" style={{ animationDelay: `${i * -0.5}s` }} cx={60 + i * 70} cy={150 - i * 13} r="5" />) : null}
    {variant === "showgraphy" ? [0,1,2,3,4,5].map(i => <path key={i} className="detail-tick" style={{ animationDelay: `${i * -0.2}s` }} d={`M${44+i*42} 174v-7`} />) : null}
    {variant === "experience-title" ? [0,1,2].map(i => <path key={i} className="detail-tick" style={{ animationDelay: `${i * -0.4}s` }} d={`M${75+i*65} 155v-15`} />) : null}
    {variant === "contact-title" ? [0,1,2].map(i => <path key={i} className="detail-wave" style={{ animationDelay: `${i * -0.65}s` }} d={`M${108-i*9} ${51-i*10} Q150 ${30-i*10} ${191+i*9} ${48-i*10}`} />) : null}
    {variant === "profiles-title" ? [[48,105],[132,43],[238,91],[168,151]].map(([x,y],i) =>
      <circle key={x} className="detail-node" style={{ animationDelay: `${i * -0.6}s` }} cx={x} cy={y} r="4" />) : null}
    {variant === "about-title" ? <path className="detail-glint" d="M92 82l58-32 57 31-57 31Z" /> : null}
  </svg>;
}
