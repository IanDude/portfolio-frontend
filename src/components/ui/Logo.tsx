import { Link } from "react-router";
import { toggleTheme, useTheme } from "../common/useTheme";
import HoodedFigure from "./HoodedFigure";
import ThemeBadge from "./ThemeBadge";

const Logo: React.FC = () => {
  const dark = useTheme() === "dark";
  const label = `Switch to ${dark ? "light" : "dark"} mode`;
  return (
    <span className="logo">
      <button
        type="button"
        className="theme-toggle"
        onClick={(event) => toggleTheme(event.currentTarget)}
        aria-label={label}
        title={label}
      >
        <HoodedFigure size={34} />
        <ThemeBadge dark={dark} />
      </button>
      <Link to="/">
        <b>IDA</b>
      </Link>
    </span>
  );
};
export default Logo;
