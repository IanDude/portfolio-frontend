import { Link, useLocation } from "react-router";
import { Button, Nav, Navbar } from "rsuite";
import Logo from "./Logo";
import "./NavigationBar.css";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const NavigationBar: React.FC = () => {
  const { pathname } = useLocation();
  // Keeps "Blog" highlighted on /blog/some-post.
  const section = `/${pathname.split("/")[1]}`;
  return (
    <header className="sticky top-0 z-5">
      <Navbar className="top">
        <Navbar.Brand as="div">
          <Logo />
        </Navbar.Brand>
        <Nav activeKey={section}>
          {links.map((link) => (
            <Nav.Item key={link.to} as={Link} to={link.to} eventKey={link.to}>
              {link.label}
            </Nav.Item>
          ))}
        </Nav>
        <Button className="ml-auto" appearance="primary" as={Link} to="/contact">
          Hire me
        </Button>
      </Navbar>
    </header>
  );
};
export default NavigationBar;
