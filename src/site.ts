import type { PostSummary, ProjectSummary } from "./types.ts";

// Titles and descriptions for every public page. The pages show them in the browser tab, and the
// build writes them into the HTML files that search engines and link previews read.
export interface PageInfo {
  path: string;
  title: string;
  description: string;
  /** File in src/pages, so the build can preload its code. */
  source: string;
}

export const siteName = "Ian Dudley Alojado";

export const pages = {
  home: {
    path: "/",
    title: `${siteName} | Backend-focused full-stack developer`,
    description:
      "Portfolio of Ian Dudley Alojado, a full-stack developer who builds reliable backends and the interfaces on top.",
    source: "Home.tsx",
  },
  about: {
    path: "/about",
    title: `About | ${siteName}`,
    description: "Background, skills and experience of Ian Dudley Alojado, a backend-focused full-stack developer.",
    source: "About.tsx",
  },
  projects: {
    path: "/projects",
    title: `Projects | ${siteName}`,
    description: "Backend, full-stack and frontend projects by Ian Dudley Alojado, with the decisions behind each one.",
    source: "Projects.tsx",
  },
  blog: {
    path: "/blog",
    title: `Blog | ${siteName}`,
    description: "Notes by Ian Dudley Alojado on backend development, tools and working as a developer.",
    source: "Blog.tsx",
  },
  contact: {
    path: "/contact",
    title: `Contact | ${siteName}`,
    description: "Get in touch with Ian Dudley Alojado about a project or a role.",
    source: "Contact.tsx",
  },
  notFound: {
    path: "/404",
    title: `Page Not Found | ${siteName}`,
    description: "This page does not exist.",
    source: "NotFound.tsx",
  },
} satisfies Record<string, PageInfo>;

export const projectPage = (project: ProjectSummary): PageInfo => ({
  path: `/projects/${project.slug}`,
  title: `${project.title} | ${siteName}`,
  description: project.summary,
  source: "ProjectPage.tsx",
});

export const postPage = (post: PostSummary): PageInfo => ({
  path: `/blog/${post.slug}`,
  title: `${post.title} | ${siteName}`,
  description: post.excerpt,
  source: "BlogPost.tsx",
});

export const publicPages = (projects: ProjectSummary[], posts: PostSummary[]): PageInfo[] => [
  pages.home,
  pages.about,
  pages.projects,
  ...projects.map(projectPage),
  pages.blog,
  ...posts.map(postPage),
  pages.contact,
];
