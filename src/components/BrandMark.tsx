type BrandMarkProps = { size?: number; className?: string };

export function BrandMark({ size = 36, className }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect width="64" height="64" rx="17" fill="#15132B" />
      <circle cx="32" cy="29" r="16" fill="#FFC53D" />
      <path d="M9 40c8-7 15-3 22 2s15 6 24-2v12c-8 7-16 5-24 0s-14-6-22-1z" fill="#FF5E4A" />
      <circle cx="32" cy="29" r="6.5" fill="#15132B" />
    </svg>
  );
}
