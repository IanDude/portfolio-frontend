import { useRef } from "react";
import { useNavigate } from "react-router";
import SocialLinks from "./SocialLinks";

const CLICKS_TO_UNLOCK = 5;

const Footer: React.FC = () => {
  const navigate = useNavigate();
  const clicks = useRef(0);

  // Hidden owner entrance: the login page only opens with this state, see Login.tsx.
  const countClick = () => {
    clicks.current += 1;
    if (clicks.current < CLICKS_TO_UNLOCK) return;
    clicks.current = 0;
    navigate("/login", { state: { unlocked: true } });
  };

  return (
    <footer className="flex flex-wrap justify-between gap-2 border-t-2 border-line p-6 text-sm/normal">
      <span className="select-none" onClick={countClick}>
        &copy; {new Date().getFullYear()} Ian Dudley Alojado
      </span>
      <SocialLinks />
    </footer>
  );
};
export default Footer;
