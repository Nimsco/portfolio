import { GraduationCap, MoveUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionField } from "@/components/ui/SectionField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, experience } from "@/data/experience";

export function Experience() {
  return (
    <section className="content-section experience-section" id="experience" aria-labelledby="experience-title">
      <SectionField kind="experience" />
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            id="experience-title"
            label="Experience & education"
            title="A path shaped by building and testing."
            description="The experience and education behind my current focus."
          />
        </Reveal>
        <div className="experience-timeline">
          <Reveal className="timeline-entry">
            <span className="timeline-marker" aria-hidden="true" />
            <span className="timeline-date">{experience.startDate} to {experience.endDate}</span>
            <div className="timeline-main">
              <div><p className="timeline-type">Professional experience</p><h3>{experience.role}</h3><p className="timeline-place">{experience.company}</p></div>
              <MoveUpRight size={17} aria-hidden="true" />
            </div>
          </Reveal>
          <Reveal className="timeline-entry">
            <span className="timeline-marker" aria-hidden="true"><GraduationCap size={15} /></span>
            <span className="timeline-date">{education.status}</span>
            <div className="timeline-main">
              <div>
                <p className="timeline-type">Education</p>
                <h3>{education.degree}</h3>
                <p className="timeline-place">{education.college}<br />{education.university}</p>
                <p className="timeline-location">{education.location}</p>
              </div>
              <MoveUpRight size={17} aria-hidden="true" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
