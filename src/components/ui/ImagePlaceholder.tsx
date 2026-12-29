interface ImagePlaceholderProps {
  height: number;
  label?: string;
}

const ImagePlaceholder = ({ height, label = "Image" }: ImagePlaceholderProps) => {
  return (
    <div className="ph" style={{ height }} role="img" aria-label={label}>
      {label}
    </div>
  );
};
export default ImagePlaceholder;
