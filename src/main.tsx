import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "rsuite/dist/rsuite-no-reset.css";
import App from "./App.tsx";
import { createBrowserRouter, RouterProvider, type DataRouter } from "react-router";
import NotFound from "./pages/NotFound.tsx";
import Home from "./pages/Home.tsx";
import About from "./pages/About.tsx";
import Projects from "./pages/Projects.tsx";
import Blog from "./pages/Blog.tsx";
import Contact from "./pages/Contact.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";

const router: DataRouter = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppWrapper>
        <App />
      </AppWrapper>
    ),
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "projects", element: <Projects /> },
      { path: "blog", element: <Blog /> },
      { path: "contact", element: <Contact /> },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
