import { Link, useLocation } from "react-router";
import { Button } from "rsuite";
import PageMeta from "../components/common/PageMeta";
import HoodedFigure from "../components/ui/HoodedFigure";
import { pages } from "../site";

const NotFound: React.FC = () => {
  const { pathname } = useLocation();
  return (
    <>
      <PageMeta {...pages.notFound} />
      <section className="wrap nf">
        <div className="nf-code" aria-hidden="true">
          <span>4</span>
          <HoodedFigure className="nf-figure" />
          <span>4</span>
        </div>
        <h1>Page not found</h1>
        <p className="lead">
          I looked everywhere, but there is nothing at <code className="nf-path">{pathname}</code>
        </p>
        <div className="nf-actions">
          <Button appearance="primary" size="lg" as={Link} to="/">
            Back to home
          </Button>
          <Button size="lg" as={Link} to="/projects">
            View projects
          </Button>
        </div>
      </section>
    </>
  );
};
export default NotFound;
