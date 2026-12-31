/** Markdown export for Present feature */

export function exportToMarkdown(slides: { type: string; title?: string; content?: string; image?: string }[]): string {
  let md = "# Presentation Outline\n\n";

  for (const slide of slides) {
    if (slide.type === "title") {
      md += `## ${slide.title || "Title"}\n\n`;
      if (slide.content) md += `${slide.content}\n\n`;
    } else {
      md += `### ${slide.title || "Slide"}\n\n`;
      if (slide.content) md += `${slide.content}\n\n`;
      if (slide.image) md += `![${slide.title}](${slide.image})\n\n`;
    }
    md += "---\n\n";
  }

  return md;
}

export function downloadMarkdown(content: string, filename = "presentation.md"): void {
  const blob = new Blob([content], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
