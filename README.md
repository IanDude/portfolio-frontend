# Ian Dudley Alojado: Portfolio

My portfolio site: projects with the decisions behind them, a blog and a contact page. It is a single-page React app, and the build also writes a ready-made HTML file for every public page so that search engines and link previews can read it.

> **Work in progress.** The projects, posts, jobs and education shown on the site are placeholder content for now.

## Features

- Project pages and blog posts, with search and filters
- Light and dark mode. It follows your system setting until you pick one
- Page transitions that turn off for visitors who prefer reduced motion
- Page code that downloads only when a page is opened
- An owner dashboard for projects, posts, career, skills and messages (view-only for now)

## Built with

React 19, TypeScript, Vite, React Router, RSuite and Tailwind CSS. It gets its content from a separate API, planned in NestJS.

## Run it locally

You need Node.js 22.22 or newer.

```bash
git clone https://github.com/IanDude/portfolio-frontend.git
cd portfolio-frontend
npm ci
npm run dev
```

Then open http://localhost:5173. You don't need the API for this: in development, every call is answered with mock data.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds the site into `dist` |
| `npm run preview` | Serves the build locally. Unlike `npm run dev`, it needs the API |
| `npm run lint` | Runs ESLint |

## Where things are

| Path | Contents |
| --- | --- |
| `src/api` | Every API call, and the `request` function they go through |
| `src/mocks` | The mock projects, posts, jobs, skills and messages used in development |
| `src/loaders.ts` | What each page loads before it is shown |
| `src/content.ts` | Fixed text: introduction, education, contact links |
| `src/site.ts` | Title and description of every public page |
| `src/theme.css` | Colors for both themes, changes to RSuite's components, animations. Everything else is styled with Tailwind classes |
| `src/pages` | One file per page, with the dashboard in `admin` |
| `src/context` | Sign-in state for the dashboard |
| `src/components` | Shared pieces such as the navigation, cards and theme button |
| `vite-plugin-static-pages.ts` | Writes the HTML files, `404.html`, `robots.txt` and `sitemap.xml` |

## API

The site calls these addresses below `VITE_API_URL`. The exact fields are in `src/types.ts`.

| Call | Returns |
| --- | --- |
| `GET /projects`, `GET /posts` | Published entries, `sections` not needed |
| `GET /projects/:slug`, `GET /posts/:slug` | One published entry with its `sections`, or 404 |
| `GET /career`, `GET /skills` | All entries |
| `POST /contact` | Nothing. Receives `name`, `email`, `message` and `website` |
| `POST /auth/login` | `{ "email": "..." }` and a session cookie, or 401. Receives `email` and `password` |
| `POST /auth/logout` | Nothing. Clears the cookie |
| `GET /admin/projects`, `GET /admin/posts` | All entries, drafts included. 401 without a session |
| `GET /admin/messages` | Contact messages. 401 without a session |

What the API has to take care of:

- **Access:** check the session on every `/admin` call. The site only hides the dashboard, it cannot protect the data.
- **Session cookie:** make it `HttpOnly`, `Secure` and `SameSite=Lax`. Host the API on the same domain as the site or a subdomain of it, or browsers may not send the cookie.
- **CORS:** if the API has its own address, allow the site's exact origin, with credentials.
- **Spam:** limit how often `/contact` and `/auth/login` can be called, and drop messages where `website` is filled in. That field is hidden from people.

## Deploy

Set these in `.env.local` or in your host's environment variables:

| Variable | Example | Needed for |
| --- | --- | --- |
| `VITE_API_URL` | `https://api.example.com` | All content. Without it, the site calls `/api` on its own address |
| `SITE_URL` | `https://example.com` | Preview images, canonical links and the sitemap |

Leave `NODE_ENV` out of your `.env` files. `npm run dev` and `npm run build` each set the right value, and `NODE_ENV=development` in `.env` would put the mock data in the build too.

Then run `npm run build` and publish the `dist` folder on any static host, at the root of a domain. Hosts that support a custom `404.html` need no extra routing rules.

Keep the API running during the build. The build asks it for the published projects and posts, and writes an HTML file and sitemap entry for each one. Build again after publishing something new.

## License

[MIT](LICENSE)
