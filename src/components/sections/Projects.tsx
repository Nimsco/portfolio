import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionField } from "@/components/ui/SectionField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";
import { DepthStudy } from "@/components/ui/DepthStudy";
import { GraphicStage } from "@/components/ui/GraphicStage";

function ProjectStudy({ variant, thumbnail, title }: { variant: "showgraphy" | "neforum"; thumbnail: string | null; title: string }) {
  if (thumbnail) {
    return (
      <div className="project-thumbnail">
        <Image src={thumbnail} alt={`${title} project thumbnail`} fill sizes="(max-width: 760px) 100vw, 50vw" />
      </div>
    );
  }

  const fallback = (
    <div className="project-fallback-art" aria-hidden="true">
      <div className="study-grid" />
      <div className="study-orbit study-orbit-one" />
      <div className="study-orbit study-orbit-two" />
      <div className="study-cube">
        <span className="cube-face cube-front"><span className="cube-inlay" /></span>
        <span className="cube-face cube-back" />
        <span className="cube-face cube-left" />
        <span className="cube-face cube-right" />
        <span className="cube-face cube-top" />
        <span className="cube-face cube-bottom" />
      </div>
    </div>
  );
  return <GraphicStage variant={variant} className={`project-study project-study-${variant}`} fallback={fallback} />;
}

export function Projects() {
  return (
    <section className="content-section projects-section" id="work" aria-labelledby="work-title">
      <SectionField kind="work" />
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            id="work-title"
            label="Selected projects"
            title="Selected work."
            description="Selected applications in web development."
          />
        </Reveal>
        <div className="project-list">
          {projects.map((project) => (
            <Reveal key={project.title}>
              <article className={`project-row project-row-${project.visual}`}>
                <DepthStudy><ProjectStudy variant={project.visual} thumbnail={project.thumbnail} title={project.title} /></DepthStudy>
                <div className="project-details">
                  <span className="project-label">Featured project</span>
                  <h3>{project.title}</h3>
                  {project.description ? <p>{project.description}</p> : null}
                  <details className="project-disclosure">
                    <summary>Explore features</summary>
                    <ul>{project.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
                  </details>
                  <div className="project-availability">
                    {project.technologies.length > 0 ? (
                      <ul>{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
                    ) : null}
                    {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
                    {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer">View source <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
