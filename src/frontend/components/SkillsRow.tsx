import { useState } from "react";
import { content } from "../content/schema";
import SkillTile from "./SkillTile";

export default function SkillsRow() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const skillsToShow = content.skills.slice(0, 12);

  return (
    <section id="skills" className="py-[var(--space-4xl)] bg-ink-800" aria-labelledby="skills-heading">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <h2 id="skills-heading" className="font-display font-bold uppercase tracking-wider text-paper mb-[var(--space-2xl)] text-[28px]">
          I&apos;M GOOD AT THIS
        </h2>
        <div className="flex flex-wrap gap-4" role="list" aria-label="Skills">
          {skillsToShow.map((skill, index) => (
            <SkillTile
              key={skill.name}
              skill={skill}
              index={index}
              isHovered={hoveredIndex === index}
              onHover={() => setHoveredIndex(index)}
              onLeave={() => setHoveredIndex(null)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
