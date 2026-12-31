#!/usr/bin/env node
/** Add new project entry */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function addProject() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log("📝 Add new project\n");

  const title = await rl.question("Title: ");
  const description = await rl.question("Description: ");
  const tagsInput = await rl.question("Tags (comma-separated): ");
  const tags = tagsInput.split(",").map(t => t.trim()).filter(Boolean);

  console.log("\nLinks (at least one required):");
  const links = [];
  while (true) {
    const label = await rl.question("  Label (e.g., 'Live demo', 'Source', or empty to finish): ");
    if (!label) break;
    const url = await rl.question("  URL: ");
    if (!url) {
      console.error("❌ URL required");
      continue;
    }
    links.push({ label, url });
  }

  if (links.length === 0) {
    console.error("❌ At least one link required");
    process.exit(1);
  }

  const imageInput = await rl.question("Image filename (optional, in frontend/public/images/projects/): ");

  rl.close();

  const contentPath = path.join(ROOT, "content.json");
  const content = JSON.parse(fs.readFileSync(contentPath, "utf-8"));

  content.projects.push({
    title,
    description,
    tags,
    links,
    image: imageInput ? `projects/${imageInput}` : undefined,
    date: new Date().toISOString().slice(0, 7),
  });

  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2));

  console.log("\n✅ Project added!");
  console.log("   Run `npm run sync:timeline && npm run check:content`");
}

addProject();
