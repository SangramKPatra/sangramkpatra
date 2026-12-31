#!/usr/bin/env node
/** Add new achievement entry */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import readline from "readline/promises";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function addAchievement() {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  console.log("📝 Add new achievement\n");

  const title = await rl.question("Title: ");
  const year = await rl.question("Year (YYYY): ");
  if (!/^\d{4}$/.test(year)) {
    console.error("❌ Year must be YYYY");
    process.exit(1);
  }

  const description = await rl.question("Description: ");
  const issuer = await rl.question("Issuer: ");
  const dateInput = await rl.question("Date (YYYY-MM, optional): ");
  const date = dateInput ? dateInput : undefined;

  rl.close();

  const contentPath = path.join(ROOT, "content.json");
  const content = JSON.parse(fs.readFileSync(contentPath, "utf-8"));

  content.achievements.push({
    title,
    year,
    description,
    issuer,
    date,
  });

  fs.writeFileSync(contentPath, JSON.stringify(content, null, 2));

  console.log("\n✅ Achievement added!");
  console.log("   Run `npm run sync:timeline && npm run check:content`");
}

addAchievement();
