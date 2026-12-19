import { Reveal } from "@/components/ui/Reveal";
import { SectionField } from "@/components/ui/SectionField";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/experience";
import { profile } from "@/data/profile";

export function About() {
  return (
    <section className="content-section about-section" id="about" aria-labelledby="about-title">
      <SectionField kind="about" />
      <div className="page-shell">
        <Reveal>
          <SectionHeading
            id="about-title"
            label="About"
            title="Curiosity, with a quality mindset."
            description="The through-line in my work is simple: understand the details, then make the experience clearer."
          />
        </Reveal>
        <div className="about-layout">
          <Reveal className="about-summary">
            <p>{profile.summary}</p>
            <p className="about-note">My computing degree and QA experience shape how I approach the products I build and test.</p>
          </Reveal>
          <Reveal className="about-facts">
            <div className="about-fact">
              <span className="fact-label">Education</span>
              <p>{education.degree}</p>
              <span>{education.college} · {education.university}</span>
            </div>
            <div className="about-fact">
              <span className="fact-label">Based in</span>
              <p>{profile.location}</p>
              <span>Building a path across web development and software quality</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
