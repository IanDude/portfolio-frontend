// What the API sends and receives. Dates and periods are shown exactly as the API sends them.
export type Category = "Backend" | "Full-stack" | "Frontend";

export interface ContentSection {
  heading: string;
  paragraphs: string[];
  code?: string;
}

// Lists return everything except the sections, which only the project's or post's own page needs.
export interface ProjectSummary {
  id: number;
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  category: Category;
  demoUrl: string;
  repoUrl: string;
  featured: boolean;
  status: "Published" | "Draft";
  updated: string;
  role: string;
  timeline: string;
}

export interface Project extends ProjectSummary {
  sections: ContentSection[];
}

export interface PostSummary {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  featured?: boolean;
  status: "Published" | "Draft";
}

export interface Post extends PostSummary {
  sections: ContentSection[];
}

export interface CareerEntry {
  id: number;
  role: string;
  company: string;
  period: string;
  summary: string;
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface ContactMessage {
  id: number;
  sender: string;
  preview: string;
  read: boolean;
}

/** What the contact form sends. */
export interface ContactForm {
  name: string;
  email: string;
  message: string;
  /** Hidden from people. Bots tend to fill it in, so the API should drop messages where it is not empty. */
  website: string;
}

export interface User {
  email: string;
}

export interface Credentials {
  email: string;
  password: string;
}
