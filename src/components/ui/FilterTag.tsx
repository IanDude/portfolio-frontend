import { Tag } from "rsuite";

interface FilterTagProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

const FilterTag = ({ active, onClick, children }: FilterTagProps) => {
  return (
    <Tag
      as="button"
      type="button"
      className={active ? "cursor-pointer bg-btn text-btn-text" : "cursor-pointer"}
      aria-pressed={active}
      onClick={onClick}
    >
      {children}
    </Tag>
  );
};
export default FilterTag;
