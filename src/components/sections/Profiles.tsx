import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionField } from "@/components/ui/SectionField";

export function Profiles() {
  return (
    <section className="content-section profiles-section" id="profiles" aria-labelledby="profiles-title">
      <SectionField kind="profiles" />
      <div className="page-shell">
        <SectionHeading id="profiles-title" label="Developer profiles" title="Find me online." description="Developer platforms listed in my profile." />
        <ul className="profile-list">
          {profile.profiles.map((item) => (
            <li key={item.name}>
              <span>{item.name}</span>
              {item.href ? <a href={item.href} target="_blank" rel="noreferrer">{item.displayName} <ArrowUpRight size={15} aria-hidden="true" /></a> : <span className="profile-pending">{item.displayName} · Link to be added</span>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
