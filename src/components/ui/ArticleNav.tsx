import { Link } from "react-router";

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
    <nav className="post-nav" aria-label={label}>
      {previous && (
        <Link to={previous.to}>
          <small className="lbl">← {previous.label}</small>
          {previous.title}
        </Link>
      )}
      {next && (
        <Link className="post-older" to={next.to}>
          <small className="lbl">{next.label} →</small>
          {next.title}
        </Link>
      )}
    </nav>
  );
};
export default ArticleNav;
