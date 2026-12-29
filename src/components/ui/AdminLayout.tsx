import { useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router";
import { Button, Nav, Navbar, Sidenav } from "rsuite";
import { useAuth } from "../../context/AuthContext";
import { useMessages } from "../common/useMessages";
import Logo from "./Logo";
import NavigationProgress from "./NavigationProgress";
import "./NavigationBar.css";

const sections = [
  { to: "/admin", label: "Dashboard" },
  { to: "/admin/projects", label: "Projects" },
  { to: "/admin/posts", label: "Posts" },
  { to: "/admin/career", label: "Career" },
  { to: "/admin/skills", label: "Skills" },
];

const AdminLayout: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [logoutFailed, setLogoutFailed] = useState(false);
  const unread = useMessages().filter((m) => !m.read).length;
  const links = [
    ...sections,
    { to: "/admin/messages", label: `Messages (${unread})` },
  ];
  const section = pathname.replace(/\/+$/, "");
  // Home is shown before the user is cleared. The other way round, the guard would flash the 404 page.
  const leave = async () => {
    try {
      await logout(() => navigate("/"));
    } catch {
      setLogoutFailed(true);
    }
  };

  return (
    <>
      <NavigationProgress />
      <Navbar className="top">
        <Navbar.Brand as="div">
          <Logo />
        </Navbar.Brand>
        <span>Owner admin</span>
      </Navbar>

      {/* overflow-clip contains the page-enter slide, which would otherwise flash a scrollbar. */}
      <div className="flex min-h-[calc(100vh-50px)] flex-wrap overflow-clip phone:block">
        <aside className="flex w-[220px] flex-none flex-col gap-4 border-r-2 border-line bg-panel p-4 phone:w-full phone:border-r-0 phone:border-b-2">
          <Sidenav appearance="subtle" aria-label="Admin sections">
            <Sidenav.Body>
              <Nav activeKey={section} className="phone:flex phone:flex-row phone:flex-wrap phone:gap-1">
                {links.map(({ to, label }) => (
                  <Nav.Item key={to} as={Link} to={to} eventKey={to} className="phone:w-auto">
                    {label}
                  </Nav.Item>
                ))}
              </Nav>
            </Sidenav.Body>
          </Sidenav>
          {/* Stays in view when the page is taller than the screen, and looks like the links above it. */}
          <Button
            appearance="subtle"
            className="sticky bottom-4 mx-2 mt-auto justify-center px-2 text-body [--rs-btn-subtle-active-bg:var(--rs-sidenav-subtle-hover-bg)] [--rs-btn-subtle-hover-bg:var(--rs-sidenav-subtle-hover-bg)]"
            onClick={leave}
          >
            {logoutFailed ? "Log out failed, try again" : "Log out"}
          </Button>
        </aside>
        {/* The key replays the page-enter animation (theme.css) whenever the section changes. */}
        <main key={section} className="page-enter min-w-[300px] flex-1 px-6 py-8">
          <Outlet />
        </main>
      </div>
    </>
  );
};
export default AdminLayout;
