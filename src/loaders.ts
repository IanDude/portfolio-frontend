import type { LoaderFunctionArgs } from "react-router";
import * as api from "./api";
import { ApiError } from "./api/ApiError";
import { getUser } from "./api/session";

// The router runs these before it shows a page. If one fails, PageError is shown instead.

export const loadHome = async ({ request: { signal } }: LoaderFunctionArgs) => {
  const [projects, posts, skills] = await Promise.all([
    api.getProjects(signal),
    api.getPosts(signal),
    api.getSkills(signal),
  ]);
  return { projects, posts, skills };
};

export const loadAbout = async ({ request: { signal } }: LoaderFunctionArgs) => {
  const [career, skills] = await Promise.all([api.getCareer(signal), api.getSkills(signal)]);
  return { career, skills };
};

export const loadProjects = ({ request }: LoaderFunctionArgs) => api.getProjects(request.signal);

export const loadPosts = ({ request }: LoaderFunctionArgs) => api.getPosts(request.signal);

// An unknown address is not a failure: the page shows "not found" when it gets null.
const orNull = (error: unknown) => {
  if (error instanceof ApiError && error.status === 404) return null;
  throw error;
};

export const loadProject = async ({ params, request: { signal } }: LoaderFunctionArgs) => {
  const [project, all] = await Promise.all([
    api.getProject(params.slug!, signal).catch(orNull),
    api.getProjects(signal),
  ]);
  return { project, all };
};

export const loadPost = async ({ params, request: { signal } }: LoaderFunctionArgs) => {
  const [post, all] = await Promise.all([api.getPost(params.slug!, signal).catch(orNull), api.getPosts(signal)]);
  return { post, all };
};

// These run before RequireAuth can step in, so they ask for nothing when signed out, and treat an
// expired session the same way. RequireAuth then shows the 404 page, so the null never reaches a page.
const ownerOnly =
  <T>(load: (signal: AbortSignal) => Promise<T>) =>
  async ({ request }: LoaderFunctionArgs): Promise<T> => {
    const signedOut = null as T;
    if (!getUser()) return signedOut;
    try {
      return await load(request.signal);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return signedOut;
      throw error;
    }
  };

export const loadMessages = ownerOnly(api.getMessages);
// The login page skips the form for a remembered owner. This finds out first if that session has expired.
export const checkSession = loadMessages;
export const loadAllProjects = ownerOnly(api.getAllProjects);
export const loadAllPosts = ownerOnly(api.getAllPosts);
export const loadCareer = ownerOnly(api.getCareer);
export const loadSkills = ownerOnly(api.getSkills);
export const loadDashboard = ownerOnly(async (signal) => {
  const [projects, posts, career] = await Promise.all([
    api.getAllProjects(signal),
    api.getAllPosts(signal),
    api.getCareer(signal),
  ]);
  return { projects, posts, career };
});
