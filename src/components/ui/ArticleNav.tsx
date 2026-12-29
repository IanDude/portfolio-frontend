import { Link } from "react-router";
import Label from "./Label";

interface NavTarget {
  to: string;
  title: string;
  label: string;
}

interface ArticleNavProps {
  label: string;
  previous?: NavTarget;
  next?: NavTarget;
}

const ArticleNav = ({ label, previous, next }: ArticleNavProps) => {
  return (
    <nav className="mt-12 flex flex-wrap justify-between gap-6 border-t-2 border-line pt-6" aria-label={label}>
      {previous && (
        <Link to={previous.to}>
          <Label tight>← {previous.label}</Label>
          {previous.title}
        </Link>
      )}
      {next && (
        <Link className="ml-auto text-right" to={next.to}>
          <Label tight>{next.label} →</Label>
          {next.title}
        </Link>
      )}
    </nav>
  );
};
export default ArticleNav;
