import { useLocation, useNavigate, type Location, type NavigateFunction } from "react-router";
import { Nav } from "rsuite";
import "./NavigationBar.css";

const NavigationBar: React.FC = () => {
  const navigate: NavigateFunction = useNavigate();
  const location: Location = useLocation();
  return (
    <>
      <header className="flex flex-row justify-between m-5 ">
        <div className="flex flex-row gap-3">
          <img alt="logo" />
          <p>IDA</p>
        </div>
        <Nav activeKey={location.pathname} onSelect={(eventKey) => navigate(eventKey)} className="custom-nav">
          <Nav.Item eventKey={"/"} className="text-sm">
            Home
          </Nav.Item>
          <Nav.Item eventKey={"/about"} className="text-sm">
            About
          </Nav.Item>
          <Nav.Item eventKey={"/projects"} className="text-sm">
            Projects
          </Nav.Item>
          <Nav.Item eventKey={"/blog"} className="text-sm">
            Blog
          </Nav.Item>
          <Nav.Item eventKey={"/contact"} className="text-sm">
            Contact
          </Nav.Item>
        </Nav>
      </header>
    </>
  );
};
export default NavigationBar;
