// Fixed site text that does not come from the API, so it is part of the live build.
// Still placeholder: replace the education, years, texts and links with your own before publishing.
import type { Category } from "./types";

export const categories: ("All" | Category)[] = ["All", "Backend", "Full-stack", "Frontend"];

export const yearsOfExperience = 4;

export const education = {
  degree: "BS in Information Technology",
  school: "Example State University, 2022",
};

export const profile = {
  lead: "I design APIs, databases and background services that stay fast under load, then build clean React interfaces for them. Open to full-time and freelance work.",
  about: [
    "I am a full-stack developer who enjoys the backend most: modeling data, designing APIs and making slow things fast. I like systems that are boring in the best way, because they keep working when nobody is watching.",
    "I also build the interfaces on top, so I know what a frontend needs from an API. Away from work I write about what I learn, tinker with side projects and look for good coffee.",
  ],
};

// TODO: replace the "#" links with your real profiles.
export const contactMethods = [
  { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
  { label: "GitHub", value: "@your-github", href: "#" },
  { label: "LinkedIn", value: "in/your-linkedin", href: "#" },
];
