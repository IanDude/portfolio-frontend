import type {
  CareerEntry,
  ContactForm,
  ContactMessage,
  Credentials,
  Post,
  PostSummary,
  Project,
  ProjectSummary,
  SkillGroup,
  User,
} from "../types";
import { request } from "./client";

// Public. Only published projects and posts.
export const getProjects = (signal?: AbortSignal) => request<ProjectSummary[]>("GET", "/projects", { signal });
export const getProject = (slug: string, signal?: AbortSignal) =>
  request<Project>("GET", `/projects/${encodeURIComponent(slug)}`, { signal });
export const getPosts = (signal?: AbortSignal) => request<PostSummary[]>("GET", "/posts", { signal });
export const getPost = (slug: string, signal?: AbortSignal) =>
  request<Post>("GET", `/posts/${encodeURIComponent(slug)}`, { signal });
export const getCareer = (signal?: AbortSignal) => request<CareerEntry[]>("GET", "/career", { signal });
export const getSkills = (signal?: AbortSignal) => request<SkillGroup[]>("GET", "/skills", { signal });
export const sendMessage = (form: ContactForm) => request<void>("POST", "/contact", { body: form });

// Session
export const login = (credentials: Credentials) => request<User>("POST", "/auth/login", { body: credentials });
export const logout = () => request<void>("POST", "/auth/logout");

// Owner only. Drafts included.
export const getAllProjects = (signal?: AbortSignal) => request<ProjectSummary[]>("GET", "/admin/projects", { signal });
export const getAllPosts = (signal?: AbortSignal) => request<PostSummary[]>("GET", "/admin/posts", { signal });
export const getMessages = (signal?: AbortSignal) => request<ContactMessage[]>("GET", "/admin/messages", { signal });
