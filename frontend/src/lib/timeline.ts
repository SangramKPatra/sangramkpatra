/** Timeline generation — shared between sync-timeline.mjs script and lib/timeline.ts */

export type ExperienceEntry = {
  year: string;
  startDate: string;
  endDate: string | null;
  role: string;
  company: string;
  description: string;
  tags: string[];
};

export type ProjectEntry = {
  title: string;
  description: string;
  tags: string[];
  links: { label: string; url: string }[];
  image?: string;
  date?: string;
};

export type AchievementEntry = {
  title: string;
  year: string;
  description: string;
  issuer: string;
  date?: string;
};

export type TimelineEntry = {
  year: string;
  startDate: string;
  endDate: string | null;
  role: string;
  company: string;
  type: "job" | "project" | "highlight";
  description: string;
  tags: string[];
};

/** Generate timeline from experience, projects, achievements */
export function buildTimeline(
  experience: ExperienceEntry[],
  projects: ProjectEntry[],
  achievements: AchievementEntry[]
): TimelineEntry[] {
  const timeline: TimelineEntry[] = [];

  // Jobs (type: "job")
  for (const exp of experience) {
    timeline.push({
      year: exp.year,
      startDate: exp.startDate,
      endDate: exp.endDate,
      role: exp.role,
      company: exp.company,
      type: "job",
      description: exp.description,
      tags: exp.tags,
    });
  }

  // Projects (type: "project")
  for (const proj of projects) {
    const year = proj.date?.slice(0, 4) ?? "2024";
    timeline.push({
      year,
      startDate: proj.date ?? `${year}-01`,
      endDate: null,
      role: proj.title,
      company: "Project",
      type: "project",
      description: proj.description,
      tags: proj.tags,
    });
  }

  // Achievements (type: "highlight")
  for (const ach of achievements) {
    timeline.push({
      year: ach.year,
      startDate: ach.date ?? `${ach.year}-01`,
      endDate: null,
      role: ach.title,
      company: ach.issuer,
      type: "highlight",
      description: ach.description,
      tags: [],
    });
  }

  // Sort: oldest first
  timeline.sort((a, b) => {
    const aStart = a.startDate;
    const bStart = b.startDate;
    if (aStart < bStart) return -1;
    if (aStart > bStart) return 1;
    return 0;
  });

  return timeline;
}
