import type { Plugin } from "vite";
import { pages, publicPages, siteName, type PageInfo } from "./src/site.ts";
import type { PostSummary, ProjectSummary } from "./src/types.ts";

const escapeHtml = (text: string) =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * Writes one HTML file per public page, each with its own title, description and link preview tags.
 * Search engines and chat apps read these without running the app. Also writes 404.html, robots.txt
 * and, when the site's address is known, sitemap.xml.
 *
 * Projects and posts come from the API, so it must be running during the build. Without it they still
 * work on the site, but have no HTML file of their own.
 */
export const staticPages = ({ siteUrl = "", apiUrl = "" }): Plugin => {
  const origin = siteUrl && new URL(siteUrl).href.replace(/\/$/, "");
  return {
    name: "static-pages",
    apply: "build",
    enforce: "post",
    async generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") return this.error("index.html is missing from the build.");
      if (!this.environment.config.isProduction) {
        this.warn("NODE_ENV is \"development\", so this build shows mock data. Do not publish it. See README.md.");
      }
      const template = String(index.source);

      const preloads = (page: PageInfo) => {
        const chunk = Object.values(bundle).find(
          (file) => file.type === "chunk" && file.facadeModuleId?.endsWith(`/src/pages/${page.source}`),
        );
        if (chunk?.type !== "chunk") return [];
        return [chunk.fileName, ...chunk.imports]
          .filter((file) => !template.includes(file))
          .map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`);
      };

      const render = (page: PageInfo) => {
        const title = escapeHtml(page.title);
        const description = escapeHtml(page.description);
        const tags = [
          `<meta data-static name="description" content="${description}" />`,
          `<meta property="og:site_name" content="${escapeHtml(siteName)}" />`,
          `<meta property="og:type" content="${page.source === "BlogPost.tsx" ? "article" : "website"}" />`,
          `<meta property="og:title" content="${title}" />`,
          `<meta property="og:description" content="${description}" />`,
          `<meta name="twitter:card" content="summary_large_image" />`,
          ...preloads(page),
        ];
        if (page === pages.notFound) {
          tags.push(`<meta name="robots" content="noindex" />`);
        } else if (origin) {
          tags.push(
            `<link rel="canonical" href="${origin}${page.path}" />`,
            `<meta property="og:url" content="${origin}${page.path}" />`,
            `<meta property="og:image" content="${origin}/og.png" />`,
          );
        }
        return template
          .replace(/<title>.*?<\/title>/, () => `<title data-static>${title}</title>`)
          .replace("</head>", () => `  ${tags.join("\n    ")}\n  </head>`);
      };

      const load = async <T>(path: string): Promise<T> => {
        const response = await fetch(apiUrl.replace(/\/$/, "") + path, { signal: AbortSignal.timeout(20_000) });
        if (!response.ok) throw new Error(`${path} answered with status ${response.status}`);
        return (await response.json()) as T;
      };
      let projects: ProjectSummary[] = [];
      let posts: PostSummary[] = [];
      try {
        if (!/^https?:/.test(apiUrl)) throw new Error("VITE_API_URL is not set to a full address");
        [projects, posts] = await Promise.all([load<ProjectSummary[]>("/projects"), load<PostSummary[]>("/posts")]);
      } catch (error) {
        this.warn(`No HTML files were written for projects and posts: ${(error as Error).message}. See README.md.`);
      }
      const allPages = publicPages(projects, posts);

      const emit = (fileName: string, source: string) => this.emitFile({ type: "asset", fileName, source });

      index.source = render(pages.home);
      for (const page of allPages) {
        if (page !== pages.home) emit(`${page.path.slice(1)}/index.html`, render(page));
      }
      emit("404.html", render(pages.notFound));
      emit("robots.txt", `User-agent: *\nAllow: /\n${origin && `\nSitemap: ${origin}/sitemap.xml\n`}`);

      if (origin) {
        const urls = allPages.map((page) => `  <url><loc>${escapeHtml(origin + page.path)}</loc></url>`);
        emit(
          "sitemap.xml",
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
        );
      } else {
        this.warn("SITE_URL is not set, so preview images, canonical links and sitemap.xml were left out. See README.md.");
      }
    },
  };
};
