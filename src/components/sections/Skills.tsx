import { Reveal } from "@/components/ui/Reveal";
import { SectionField } from "@/components/ui/SectionField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, skillGroups } from "@/data/skills";
import { SkillOrbit } from "@/components/ui/SkillOrbit";

export function Skills() {
  return (
    <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
      <SectionField kind="skills" />
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            id="skills-title"
            label="Technical skills"
            title="Tools I work with."
            description="A practical foundation across programming, web development, data, and quality-focused work."
          />
        </Reveal>
        <SkillOrbit />
        <div className="skill-list" role="list">
          {skillGroups.map((group) => (
            <Reveal key={group.title}>
              <div className="skill-row" role="listitem">
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="certification-strip">
          <div className="certification-heading">
            <span className="fact-label">Training</span>
            <h3>AWS Academy</h3>
          </div>
          <ul>
            {certifications.map((certification) => <li key={certification}>{certification}</li>)}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
