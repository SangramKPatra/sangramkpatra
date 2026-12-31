#!/usr/bin/env node
/** Sync timeline from experience, projects, achievements */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function buildTimeline(experience, projects, achievements) {
  const timeline = [];

  // Jobs
  for (const exp of experience) {
    timeline.push({
      year: exp.year,
      startDate: exp.startDate,
      endDate: exp.endDate,
      role: exp.role,
      company: exp.company,
      type: "job",
      description: exp.description,
      tags: exp.tags ?? [],
    });
  }

  // Projects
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
      tags: proj.tags ?? [],
    });
  }

  // Achievements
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

  // Sort oldest first
  timeline.sort((a, b) => {
    const aStart = a.startDate;
    const bStart = b.startDate;
    if (aStart < bStart) return -1;
    if (aStart > bStart) return 1;
    return 0;
  });

  return timeline;
}

async function syncTimeline() {
  console.log("🔄 Syncing timeline...\n");

  const contentPath = path.join(ROOT, "content.json");
  const content = JSON.parse(fs.readFileSync(contentPath, "utf-8"));

  const timeline = buildTimeline(
    content.experience ?? [],
    content.projects ?? [],
    content.achievements ?? []
  );

  content.timeline = timeline;

  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2));

  console.log(`✅ Timeline synced: ${timeline.length} entries`);
  console.log("   Run `npm run check:content` to validate.");
}

syncTimeline();
