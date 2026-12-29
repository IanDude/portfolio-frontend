interface LabelProps {
  as?: "small" | "dt";
  /** Less space below, for a label that sits right on top of its value. */
  tight?: boolean;
  className?: string;
  children: React.ReactNode;
}

// The small capital letters above a section or a value.
const Label = ({ as: Element = "small", tight = false, className = "", children }: LabelProps) => {
  return (
    <Element className={`block text-xs/normal tracking-[0.06em] uppercase ${tight ? "mb-1" : "mb-3"} ${className}`}>
      {children}
    </Element>
  );
};
export default Label;
