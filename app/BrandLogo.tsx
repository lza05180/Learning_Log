type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 80 80"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="4" width="72" height="72" rx="22" fill="#171A4A" />
      <path
        d="M18 27c9-4 16-2 22 3v28c-6-5-13-7-22-3V27Z"
        fill="#CFC7FF"
      />
      <path
        d="M62 27c-9-4-16-2-22 3v28c6-5 13-7 22-3V27Z"
        fill="#FFFFFF"
      />
      <path
        d="m53 17 2.3 5.7L61 25l-5.7 2.3L53 33l-2.3-5.7L45 25l5.7-2.3L53 17Z"
        fill="#6D4AFF"
      />
    </svg>
  );
}
