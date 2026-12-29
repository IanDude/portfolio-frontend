import { Button } from "rsuite";
import PageMeta from "../components/common/PageMeta";

// Shown when a page crashes, or when its code or data cannot be loaded, for example after losing the connection.
const PageError: React.FC = () => {
  return (
    <section className="mx-auto w-full max-w-[1160px] px-6 py-[clamp(48px,12vh,120px)] text-center">
      <PageMeta title="Something Went Wrong | Ian Dudley Alojado" description="This page could not be loaded." />
      <h1>Something went wrong</h1>
      <p className="mb-7 text-lg/normal">This page could not be loaded. Check your connection and try again.</p>
      <Button appearance="primary" size="lg" onClick={() => window.location.reload()}>
        Reload page
      </Button>
    </section>
  );
};
export default PageError;
