export interface InfoIconProps {
  className?: React.SVGAttributes<SVGSVGElement>['className'];
}

export default function InfoIcon({ className }: InfoIconProps) {
  return (
    <svg
      className={`mx-auto ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
      />
    </svg>
  );
}
