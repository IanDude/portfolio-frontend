import { useEffect } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";

interface PageMetaType {
  title: string;
  description: string;
}

interface ChildrenType {
  children: React.ReactNode;
}

const PageMeta = ({ title, description }: PageMetaType) => {
  // The build puts a title and description in the HTML for search engines (vite-plugin-static-pages.ts).
  // From here on Helmet keeps them up to date, so drop those copies.
  useEffect(() => {
    document.querySelectorAll("head [data-static]").forEach((element) => element.remove());
  }, []);

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export const AppWrapper = ({ children }: ChildrenType) => <HelmetProvider>{children} </HelmetProvider>;

export default PageMeta;
