import { Outlet, ScrollRestoration, useLocation } from "react-router";
import NavigationBar from "./components/ui/NavigationBar";
import Footer from "./components/ui/Footer";
import NavigationProgress from "./components/ui/NavigationProgress";

function App({ children }: { children?: React.ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div className="flex flex-col min-h-screen">
      <NavigationProgress />
      <NavigationBar />
      {/* The key replays the page-enter animation (theme.css) whenever the page changes. */}
      <main key={pathname} className="grow page-enter">
        {children ?? <Outlet />}
      </main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}

export default App;
