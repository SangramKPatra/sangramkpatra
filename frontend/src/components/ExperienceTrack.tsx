import { motion } from "framer-motion";
import { content } from "../content/schema";
import Tag from "./Tag";
import ProjectCard from "./ProjectCard";
import YearNav from "./YearNav";

interface TimelineEntry = {
  year: string;
  startDate: string;
  endDate: string | null;
  role: string;
  company: string;
  type: "job" | "project" | "highlight";
  description: string;
  tags: string[];
};

export default function ExperienceTrack() {
  const timelineEntries = content.timeline.map((entry): TimelineEntry => ({
    year: entry.year,
    startDate: entry.startDate,
    endDate: entry.endDate ?? "Present",
    role: entry.role,
    company: entry.company,
    type: entry.type,
    description: entry.description,
    tags: entry.tags ?? [],
  }));

  const [activeYear, setActiveYear] = useState(timelineEntries[0]?.year ?? "");

  const handleYearClick = (year: string) => {
    setActiveYear(year);
  };

  const filteredEntries = timelineEntries.filter(
    (entry) => entry.year === activeYear
  );

  return (
    <section id="experience" className="py-[var(--space-4xl)] bg-ink-800" aria-labelledby="experience-heading">
      <div className="max-w-[var(--container-max)] mx-auto px-[var(--container-padding)]">
        <YearNav
          activeYear={activeYear}
          onYearClick={handleYearClick}
        />
        <div className="overflow-x-auto" style={{ scrollSnapType: "x mandatory" }}>
          <motion.div
            className="flex scroll-snap-align start"
            style={{
              scrollSnapType: "x mandatory",
              WebkitOverflowScrolling: "touch",
            }}
          >
            {filteredEntries.map((entry) => (
              <motion.div
                key={entry.year}
                className="flex min-w-[320px] flex-col rounded-[var(--radius-card)] bg-ink-800 border border-line p-6 hover:border-signal hover:-translate-y-1 transition-all duration-[var(--duration-card)]"
                style={{ scrollSnapAlign: "start", flexDirection: "column" }}
              >
                {/* Period and role */}
                <div className="mb-4">
                  <div className="font-display font-medium text-paper mb-1">
                    {entry.role}
                  </div>
                  <div className="text-paper-dim text-sm">
                    {entry.startDate} {entry.endDate ? `to ${entry.endDate}` : "Present"}
                  </div>
                </div>

                {/* Company */}
                <div className="flex items-baseline mb-3">
                  <span className="font-display font-semibold text-signal">{entry.company}</span>
                </div>

                {/* Description */}
                <p className="text-paper-dim leading-relaxed">
                  {entry.description}
                </p>

                {/* Tags */}
                {entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4" role="list">
                    {entry.tags.map((tag) => (
                      <Tag key={tag} variant={entry.type === "highlight" ? "warm" : "default"}>
                        {tag}
                      </Tag>
                    ))}
                  </div>
                )}

                {/* Type marker */}
                {entry.type === "highlight" && (
                  <Tag
                    className="mt-2 text-xs text-warm font-medium"
                  >
                    Highlight
                  </Tag>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
