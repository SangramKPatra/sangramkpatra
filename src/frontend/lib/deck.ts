import { content } from "../content/schema";
import { buildTimeline } from "./timeline";

export interface Slide {
  type: "title" | "content";
  title?: string;
  content?: string;
  image?: string;
}

/** Build slide deck from content.json */
export function buildDeck(content: any): Slide[] {
  const slides: Slide[] = [];

  // Title slide
  slides.push({
    type: "title",
    title: content.profile.name,
    content: content.profile.role,
    image: content.profile.initials,
  });

  // Skills slide
  slides.push({
    type: "content",
    title: "Skills",
    content: content.skills.map((s: any) => s.name).join(", "),
  });

  // Project slides (one per project)
  for (const project of content.projects) {
    slides.push({
      type: "content",
      title: project.title,
      content: project.description,
      image: project.image ? `/images/${project.image}` : undefined,
    });
  }

  // Experience slides
  const timeline = buildTimeline(
    content.experience,
    content.projects,
    content.achievements
  );

  for (const entry of timeline) {
    slides.push({
      type: "content",
      title: `${entry.role} @ ${entry.company}`,
      content: entry.description,
    });
  }

  // Contact slide
  slides.push({
    type: "content",
    title: "Get in Touch",
    content: content.contactForm.invitation,
  });

  return slides;
}

/** Build PPTX (placeholder - actual implementation uses pptxgenjs) */
export async function buildPPTX(content: any): Promise<Blob> {
  // Import pptxgenjs dynamically
  const PptxGenJS = (await import("pptxgenjs")).default;
  const pptx = new PptxGenJS();
  
  const slides = buildDeck(content);
  
  pptx.defineSlideMaster({
    title: "DEFAULT",
    background: { color: "0B1020" },
  });

  for (const slide of slides) {
    const pptxSlide = pptx.addSlide({ masterName: "DEFAULT" });
    
    if (slide.type === "title") {
      pptxSlide.addText(slide.title || "", {
        x: 0.5,
        y: 1,
        w: 12,
        h: 2,
        fontFace: "Space Grotesk",
        fontSize: 48,
        bold: true,
        color: "EEF1FF",
      });
      pptxSlide.addText(slide.content || "", {
        x: 0.5,
        y: 3,
        w: 12,
        h: 1,
        fontFace: "Source Sans 3",
        fontSize: 24,
        color: "8B7CFF",
      });
    } else {
      pptxSlide.addText(slide.title || "", {
        x: 0.5,
        y: 0.5,
        w: 12,
        h: 1,
        fontFace: "Space Grotesk",
        fontSize: 36,
        bold: true,
        color: "EEF1FF",
      });
      if (slide.content) {
        pptxSlide.addText(slide.content, {
          x: 0.5,
          y: 1.5,
          w: 12,
          h: 5,
          fontFace: "Source Sans 3",
          fontSize: 18,
          color: "A9B1D6",
        });
      }
    }
  }

  return pptx.write({ outputType: "blob" });
}

/** Build PDF via print stylesheet (placeholder) */
export function buildPDF(): void {
  window.print();
}

/** Copy share link to clipboard */
export async function copyShareLink(): Promise<string> {
  const url = window.location.origin + "/present";
  await navigator.clipboard.writeText(url);
  return url;
}

/** Generate QR code for share link */
export async function generateQRCode(url: string): Promise<string> {
  const QRCode = (await import("qrcode")).default;
  return QRCode.toDataURL(url);
}
