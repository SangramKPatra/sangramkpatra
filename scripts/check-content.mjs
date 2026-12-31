#!/usr/bin/env node
/** Check content.json and image paths */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function checkContent() {
  console.log("🔍 Checking content.json...\n");

  // 1. Validate JSON structure
  const contentPath = path.join(ROOT, "content.json");
  let content;
  try {
    content = JSON.parse(fs.readFileSync(contentPath, "utf-8"));
    console.log("✅ content.json is valid JSON");
  } catch (e) {
    console.error("❌ content.json is invalid JSON:", e.message);
    process.exit(1);
  }

  let hasErrors = false;

  // 2. Check required fields
  const requiredFields = ["profile", "skills", "projects", "experience", "achievements", "timeline", "contactForm"];
  for (const field of requiredFields) {
    if (!content[field]) {
      console.error(`❌ Missing required field: ${field}`);
      hasErrors = true;
    } else {
      console.log(`✅ Field present: ${field}`);
    }
  }

  // 3. Validate profile
  if (content.profile) {
    if (!content.profile.name) {
      console.error("❌ profile.name is required");
      hasErrors = true;
    }
    if (!content.profile.avatar) {
      console.error("❌ profile.avatar is required");
      hasErrors = true;
    }
  }

  // 4. Check project links
  if (content.projects) {
    for (const project of content.projects) {
      if (!project.links || project.links.length === 0) {
        console.error(`❌ Project "${project.title}" needs at least one link`);
        hasErrors = true;
      }
    }
  }

  // 5. Check image files exist
  const imagesDir = path.join(ROOT, "frontend/public/images");
  const checkImage = (imgPath: string, context: string) => {
    if (!imgPath) return;
    const fullPath = path.join(imagesDir, imgPath);
    if (!fs.existsSync(fullPath)) {
      console.error(`❌ Missing image: ${imgPath} (referenced in ${context})`);
      hasErrors = true;
    } else {
      console.log(`✅ Image exists: ${imgPath}`);
    }
  };

  // Portrait
  if (content.profile?.avatar) {
    checkImage(content.profile.avatar, "profile.avatar");
  }

  // Project images
  if (content.projects) {
    for (const project of content.projects) {
      if (project.image) {
        checkImage(project.image, `project "${project.title}"`);
      }
    }
  }

  // 6. Validate timeline is generated
  if (content.timeline && content.timeline.length === 0) {
    console.warn("⚠️  timeline is empty — run `npm run sync:timeline`");
  }

  console.log("\n" + "=".repeat(50));
  if (hasErrors) {
    console.log("❌ Content check FAILED");
    process.exit(1);
  } else {
    console.log("✅ All checks PASSED");
    process.exit(0);
  }
}

checkContent();
