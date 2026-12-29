import { Button } from "rsuite";
import PageMeta from "../components/common/PageMeta";

// Shown when a page crashes, or when its code or data cannot be loaded, for example after losing the connection.
const PageError: React.FC = () => {
  return (
    <section className="wrap nf">
      <PageMeta title="Something Went Wrong | Ian Dudley Alojado" description="This page could not be loaded." />
      <h1>Something went wrong</h1>
      <p className="lead">This page could not be loaded. Check your connection and try again.</p>
      <Button appearance="primary" size="lg" onClick={() => window.location.reload()}>
        Reload page
      </Button>
    </section>
  );
};
export default PageError;
