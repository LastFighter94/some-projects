export default function TrendingUpIcon({
  width = 16,
  height = 16,
  className,
  color = "#B7FFAD",
}: {
  width?: number;
  height?: number;
  className?: string;
  color?: string;
}) {
  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M14.6693 4.6665L9.0026 10.3332L5.66927 6.99984L1.33594 11.3332M14.6693 8.6665V4.6665H10.6693"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
