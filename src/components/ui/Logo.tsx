import { Link } from "react-router";
import { toggleTheme, useTheme } from "../common/useTheme";
import HoodedFigure from "./HoodedFigure";
import ThemeBadge from "./ThemeBadge";

const Logo: React.FC = () => {
  const dark = useTheme() === "dark";
  const label = `Switch to ${dark ? "light" : "dark"} mode`;
  return (
    <span className="inline-flex items-center gap-2.5">
      <button
        type="button"
        className="relative -m-[3px] cursor-pointer rounded-lg p-[3px] transition-transform ease-out hover:scale-[1.12] focus-visible:outline-2 focus-visible:outline-head"
        onClick={(event) => toggleTheme(event.currentTarget)}
        aria-label={label}
        title={label}
      >
        <HoodedFigure size={34} />
        <ThemeBadge dark={dark} />
      </button>
      <Link to="/">
        <b className="text-body">IDA</b>
      </Link>
    </span>
  );
};
export default Logo;
