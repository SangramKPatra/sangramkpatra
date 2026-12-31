import { z } from "zod";
import raw from "../../../../content.json";

/** ISO date: YYYY-MM or YYYY-MM-DD. */
const date = z
  .string()
  .regex(/^\d{4}-\d{2}(-\d{2})?$/, "Use YYYY-MM or YYYY-MM-DD");

export const Profile = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  roleWords: z.array(z.string()).default([]),
  bio: z.string().min(1),
  status: z.string().optional(),
  avatar: z.string(),
  socials: z
    .object({
      github: z.string().url().optional(),
      linkedin: z.string().url().optional(),
      twitter: z.string().url().optional(),
      instagram: z.string().url().optional(),
    })
    .default({}),
  contact: z.object({
    email: z.string().email(),
    whatsapp: z.string().optional(),
  }),
});

export const Skill = z.object({
  name: z.string().min(1),
  icon: z.string().min(1),
  url: z.string().url(),
});

export const ProjectLink = z.object({
  label: z.string().min(1),
  url: z.string().url(),
});

export const Project = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  tags: z.array(z.string()).default([]),
  links: z.array(ProjectLink).min(1, "Every project needs at least one link"),
  image: z.string().optional(),
  featured: z.boolean().default(false),
  date: date.optional(),
});

export const Experience = z.object({
  year: z.string().regex(/^\d{4}$/),
  startDate: date,
  endDate: date.nullable(),
  role: z.string().min(1),
  company: z.string().min(1),
  description: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export const Achievement = z.object({
  title: z.string().min(1),
  year: z.string().regex(/^\d{4}$/),
  description: z.string().min(1),
  issuer: z.string().min(1),
  date: date.optional(),
});

export const TimelineEntryType = z.enum(["job", "project", "highlight"]);

export const TimelineEntry = z.object({
  year: z.string().regex(/^\d{4}$/),
  startDate: date,
  endDate: date.nullable(),
  role: z.string().min(1),
  company: z.string().min(1),
  type: TimelineEntryType,
  description: z.string().min(1),
  tags: z.array(z.string()).default([]),
});

export const ContactForm = z.object({
  invitation: z.string().min(1),
  successMessage: z.string().min(1),
  limits: z.object({
    name: z.number().int().positive(),
    email: z.number().int().positive(),
    subject: z.number().int().positive(),
    message: z.number().int().positive(),
  }),
});

export const Content = z.object({
  profile: Profile,
  skills: z.array(Skill).max(24),
  projects: z.array(Project),
  experience: z.array(Experience),
  achievements: z.array(Achievement),
  timeline: z.array(TimelineEntry),
  contactForm: ContactForm,
});

/** A message submitted through the contact form. Shared by client and server. */
export const ContactMessage = z.object({
  name: z.string().trim().min(1, "Enter your name").max(50),
  email: z
    .string()
    .trim()
    .email("Enter an email address like name@example.com")
    .max(50),
  subject: z.string().trim().min(1, "Enter a subject").max(50),
  message: z.string().trim().min(1, "Write a message").max(500),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Agree to the policies to send your message" }),
  }),
  token: z.string().min(1),
  website: z.string().max(0).optional(), // honeypot
});

export type Profile = z.infer<typeof Profile>;
export type Skill = z.infer<typeof Skill>;
export type ProjectLink = z.infer<typeof ProjectLink>;
export type Project = z.infer<typeof Project>;
export type Experience = z.infer<typeof Experience>;
export type Achievement = z.infer<typeof Achievement>;
export type TimelineEntryType = z.infer<typeof TimelineEntryType>;
export type TimelineEntry = z.infer<typeof TimelineEntry>;
export type ContactFormConfig = z.infer<typeof ContactForm>;
export type Content = z.infer<typeof Content>;
export type ContactMessage = z.infer<typeof ContactMessage>;

const parsed = Content.safeParse(raw);

if (!parsed.success) {
  if (import.meta.env.DEV) {
    console.error("content.json is invalid:", parsed.error.issues);
  }
  // Fall back to the raw data so the page still renders; `npm run check:content`
  // reports the exact issues and fails the build.
}

/** Site content, validated against the schemas above. */
export const content: Content = parsed.success
  ? parsed.data
  : (raw as unknown as Content);

/** Lowercase initials used as the logo mark, e.g. "Sangram Kpatra" -> "sk". */
export const initials = content.profile.name
  .split(/\s+/)
  .map((word) => word[0] ?? "")
  .join("")
  .toLowerCase();
