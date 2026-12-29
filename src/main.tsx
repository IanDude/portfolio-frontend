import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "rsuite/dist/rsuite-no-reset.css";
import "./theme.css";
import App from "./App.tsx";
import { createBrowserRouter, type DataRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import PageError from "./pages/PageError.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";
import ThemeProvider from "./components/common/ThemeProvider.tsx";
import AuthProvider from "./context/AuthProvider.tsx";
import LoadingBar from "./components/ui/LoadingBar.tsx";
import * as loaders from "./loaders.ts";

// Downloads a page's code only when someone opens that page.
const page = (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
  Component: (await load()).default,
});

const router: DataRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    hydrateFallbackElement: <LoadingBar />,
    children: [
      {
        // Inside the layout, so the navigation stays usable if a page fails to load.
        errorElement: <PageError />,
        children: [
          { index: true, loader: loaders.loadHome, lazy: page(() => import("./pages/Home.tsx")) },
          { path: "about", loader: loaders.loadAbout, lazy: page(() => import("./pages/About.tsx")) },
          { path: "projects", loader: loaders.loadProjects, lazy: page(() => import("./pages/Projects.tsx")) },
          { path: "projects/:slug", loader: loaders.loadProject, lazy: page(() => import("./pages/ProjectPage.tsx")) },
          { path: "blog", loader: loaders.loadPosts, lazy: page(() => import("./pages/Blog.tsx")) },
          { path: "blog/:slug", loader: loaders.loadPost, lazy: page(() => import("./pages/BlogPost.tsx")) },
          { path: "contact", lazy: page(() => import("./pages/Contact.tsx")) },
          { path: "*", lazy: page(() => import("./pages/NotFound.tsx")) },
        ],
      },
    ],
  },
  {
    path: "login",
    hydrateFallbackElement: <LoadingBar />,
    errorElement: <PageError />,
    loader: loaders.checkSession,
    lazy: page(() => import("./pages/Login.tsx")),
  },
  {
    path: "admin",
    hydrateFallbackElement: <LoadingBar />,
    errorElement: <PageError />,
    lazy: page(() => import("./components/common/RequireAuth.tsx")),
    children: [
      {
        // The messages also give the sidebar its unread count, so they load once for the whole admin area.
        id: "admin",
        loader: loaders.loadMessages,
        lazy: page(() => import("./components/ui/AdminLayout.tsx")),
        children: [
          {
            // Inside the layout, so the sidebar stays usable if one section fails to load.
            errorElement: <PageError />,
            children: [
              { index: true, loader: loaders.loadDashboard, lazy: page(() => import("./pages/admin/Dashboard.tsx")) },
              {
                path: "projects",
                loader: loaders.loadAllProjects,
                lazy: page(() => import("./pages/admin/AdminProjects.tsx")),
              },
              {
                path: "posts",
                loader: loaders.loadAllPosts,
                lazy: page(() => import("./pages/admin/AdminPosts.tsx")),
              },
              {
                path: "career",
                loader: loaders.loadCareer,
                lazy: page(() => import("./pages/admin/AdminCareer.tsx")),
              },
              {
                path: "skills",
                loader: loaders.loadSkills,
                lazy: page(() => import("./pages/admin/AdminSkills.tsx")),
              },
              { path: "messages", lazy: page(() => import("./pages/admin/AdminMessages.tsx")) },
            ],
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppWrapper>
      <ThemeProvider>
        <AuthProvider>
          <RouterProvider router={router} />
        </AuthProvider>
      </ThemeProvider>
    </AppWrapper>
  </StrictMode>,
);
