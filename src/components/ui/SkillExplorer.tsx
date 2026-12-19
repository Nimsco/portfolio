"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";
import { skillGroups } from "@/data/skills";

export function SkillExplorer() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const groups = skillGroups.filter(group => category === "All" || group.title === category)
    .map(group => ({ ...group, skills: group.skills.filter(skill => !term || group.title.toLowerCase().includes(term) || skill.toLowerCase().includes(term)) }))
    .filter(group => group.skills.length);
  return <div className="skill-explorer">
    <div className="explorer-controls">
      <div className="skill-search"><Search size={16} aria-hidden="true" />
        <input aria-label="Search skills" placeholder="Search skills" value={query} onChange={event => setQuery(event.target.value)} />
        {query ? <button type="button" aria-label="Clear search" onClick={() => setQuery("")}><X size={16} /></button> : null}
      </div>
      <div className="skill-filters" aria-label="Skill categories">
        {["All", ...skillGroups.map(group => group.title)].map(title => <button key={title} type="button"
          aria-pressed={category === title} onClick={() => setCategory(title)}>{title}</button>)}
      </div>
    </div>
    <div className="skill-list" role="list">
      {groups.map(group => <div className="skill-row" role="listitem" key={group.title}>
        <h3>{group.title}</h3><ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
      </div>)}
      {!groups.length ? <p className="empty-skills" role="status">No matching skills. Try another search or category.</p> : null}
    </div>
  </div>;
}
