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

      <div className="adm">
        <aside className="adm-side">
          <Sidenav appearance="subtle" aria-label="Admin sections">
            <Sidenav.Body>
              <Nav activeKey={section}>
                {links.map(({ to, label }) => (
                  <Nav.Item key={to} as={Link} to={to} eventKey={to}>
                    {label}
                  </Nav.Item>
                ))}
              </Nav>
            </Sidenav.Body>
          </Sidenav>
          <Button className="adm-logout" appearance="subtle" onClick={leave}>
            {logoutFailed ? "Log out failed, try again" : "Log out"}
          </Button>
        </aside>
        {/* The key replays the page-enter animation (theme.css) whenever the section changes. */}
        <main key={section} className="adm-main page-enter">
          <Outlet />
        </main>
      </div>
    </>
  );
};
export default AdminLayout;
