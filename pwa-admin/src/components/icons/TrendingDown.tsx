export default function TrendingDownIcon({
  width = 16,
  height = 16,
  className,
  color = "#FF9494",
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
        d="M14.6693 11.3335L9.0026 5.66683L5.66927 9.00016L1.33594 4.66683M14.6693 7.3335V11.3335H10.6693"
        stroke={color}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
