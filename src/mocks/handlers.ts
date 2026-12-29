import { ApiError } from "../api/ApiError.ts";
import type { ContactForm, Credentials } from "../types.ts";
import { career, messages, posts, projects, publishedPosts, publishedProjects, skills } from "./data.ts";

// Stands in for the API during development, using the same addresses.
export const mockRequest = (method: string, path: string, body?: unknown): unknown => {
  switch (`${method} ${path}`) {
    case "GET /projects":
      return publishedProjects;
    case "GET /posts":
      return publishedPosts;
    case "GET /career":
      return career;
    case "GET /skills":
      return skills;
    case "GET /admin/projects":
      return projects;
    case "GET /admin/posts":
      return posts;
    case "GET /admin/messages":
      return [...messages];
    case "POST /contact": {
      // Shows up in the admin inbox until the page is refreshed.
      const { name, message } = body as ContactForm;
      messages.unshift({ id: messages.length + 1, sender: name, preview: message, read: false });
      return undefined;
    }
    case "POST /auth/login":
      // Accepts any password.
      return { email: (body as Credentials).email };
    case "POST /auth/logout":
      return undefined;
  }

  const [, collection, slug] = path.match(/^\/(projects|posts)\/([^/]+)$/) ?? [];
  const list = collection === "projects" ? publishedProjects : collection === "posts" ? publishedPosts : [];
  const item = list.find((entry) => entry.slug === decodeURIComponent(slug));
  if (method === "GET" && item) return item;
  throw new ApiError(404, `Nothing mocked for ${method} ${path}`);
};
