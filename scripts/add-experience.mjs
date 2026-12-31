#!/usr/bin/env node
/** Add new experience entry */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function addExperience() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log("📝 Add new experience entry\n");

  const year = await rl.question("Year (YYYY): ");
  if (!/^\d{4}$/.test(year)) {
    console.error("❌ Year must be YYYY");
    process.exit(1);
  }

  const startDate = await rl.question("Start date (YYYY-MM or YYYY-MM-DD): ");
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(startDate)) {
    console.error("❌ Invalid date format");
    process.exit(1);
  }

  const endDateInput = await rl.question("End date (YYYY-MM or YYYY-MM-DD, or 'present'): ");
  let endDate = null;
  if (endDateInput.toLowerCase() !== "present") {
    if (!/^\d{4}-\d{2}(-\d{2})?$/.test(endDateInput)) {
      console.error("❌ Invalid date format");
      process.exit(1);
    }
    endDate = endDateInput;
  }

  const role = await rl.question("Role: ");
  const company = await rl.question("Company: ");
  const description = await rl.question("Description: ");
  const tagsInput = await rl.question("Tags (comma-separated): ");
  const tags = tagsInput.split(",").map(t => t.trim()).filter(Boolean);

  rl.close();

  const contentPath = path.join(ROOT, "content.json");
  const content = JSON.parse(fs.readFileSync(contentPath, "utf-8"));

  content.experience.push({
    year,
    startDate,
    endDate,
    role,
    company,
    description,
    tags,
  });

  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2));

  console.log("\n✅ Experience added!");
  console.log("   Run `npm run sync:timeline && npm run check:content`");
}

addExperience();
