interface ImagePlaceholderProps {
  height: number;
  label?: string;
}

const ImagePlaceholder = ({ height, label = "Image" }: ImagePlaceholderProps) => {
  return (
    <div
      className="flex items-center justify-center border-2 border-dashed border-accent bg-panel text-center text-sm/normal"
      style={{ height }}
      role="img"
      aria-label={label}
    >
      {label}
    </div>
  );
};
export default ImagePlaceholder;
