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
      <section className="mx-auto w-full max-w-[1160px] px-6 py-[clamp(48px,12vh,120px)] text-center">
        <div
          className="mb-6 flex items-center justify-center text-[clamp(110px,26vw,200px)]/none font-extrabold text-accent"
          aria-hidden="true"
        >
          <span>4</span>
          <HoodedFigure className="nf-figure size-[1em]" />
          <span>4</span>
        </div>
        <h1>Page not found</h1>
        <p className="mb-7 text-lg/normal">
          I looked everywhere, but there is nothing at <code className="wrap-anywhere text-head">{pathname}</code>
        </p>
        <div className="flex flex-wrap justify-center gap-3">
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
