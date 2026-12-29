import { Panel, type PanelProps } from "rsuite";

const Card = ({ className = "", ...props }: PanelProps) => {
  return <Panel bordered className={`border-2 border-line bg-card text-body ${className}`} {...props} />;
};
export default Card;
