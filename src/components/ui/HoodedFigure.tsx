interface HoodedFigureProps {
  className?: string;
  size?: number;
}

const HoodedFigure = ({ className, size }: HoodedFigureProps) => {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <path
        className="fill-panel stroke-body"
        d="M32 6 C 20 6 13 17 13 29 C 13 38 15 44 11 52 C 18 50 22 52 26 48 C 29 54 35 54 38 48 C 42 52 46 50 53 52 C 49 44 51 38 51 29 C 51 17 44 6 32 6 Z"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <ellipse cx="32" cy="30" rx="10" ry="13" fill="#292522" />
      <g className="lg-eyes" fill="#E8D5BE">
        <ellipse cx="27.5" cy="30" rx="2.4" ry="1.8" />
        <ellipse cx="36.5" cy="30" rx="2.4" ry="1.8" />
      </g>
    </svg>
  );
};
export default HoodedFigure;
