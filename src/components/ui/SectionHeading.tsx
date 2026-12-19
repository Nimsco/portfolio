import { SectionArtwork } from "@/components/ui/SectionArtwork";

export function SectionHeading({
  id,
  label,
  title,
  description,
}: {
  id?: string;
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      {id ? <SectionArtwork variant={id} /> : null}
      <p className="section-label">{label}</p>
      <h2 id={id}>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}

