// The large page title. Words inside <em> get the accent color.
const HeroTitle = ({ children }: { children: React.ReactNode }) => {
  return (
    <h1 className="mt-3 mb-5 text-[clamp(34px,6vw,54px)]/[1.1] [&_em]:text-accent [&_em]:not-italic">{children}</h1>
  );
};
export default HeroTitle;
