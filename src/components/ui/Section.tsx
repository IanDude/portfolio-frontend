// A page section with the site's usual width and spacing.
const Section = ({ children }: { children: React.ReactNode }) => {
  return <section className="mx-auto w-full max-w-[1160px] px-6 py-12">{children}</section>;
};
export default Section;
