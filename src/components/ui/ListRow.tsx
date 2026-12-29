interface ListRowProps {
  className?: string;
  children: React.ReactNode;
}

const ListRow = ({ className = "", children }: ListRowProps) => {
  return (
    <div className={`flex items-center justify-between gap-5 border-b border-accent py-4 ${className}`}>{children}</div>
  );
};
export default ListRow;
