import { Helmet, HelmetProvider } from "react-helmet-async";

interface PageMetaType {
  title: string;
  description: string;
}

interface ChildrenType {
  children: React.ReactNode;
}

const PageMeta = ({ title, description }: PageMetaType) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export const AppWrapper = ({ children }: ChildrenType) => <HelmetProvider>{children} </HelmetProvider>;

export default PageMeta;
