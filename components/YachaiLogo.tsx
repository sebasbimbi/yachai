"use client";

interface Props {
  size?: number;
  className?: string;
  title?: string;
}

export default function YachaiLogo({
  size = 48,
  className = "",
  title,
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="#27F3A9"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      className={className}
    >
      <path d="M 28 52 L 72 52" />
      <path d="M 28 52 L 28 44 L 38 44 L 38 36 L 46 36 L 46 28" />
      <path d="M 72 52 L 72 44 L 62 44 L 62 36 L 54 36 L 54 28" />
      <path d="M 46 28 L 54 28" />
      <path d="M 42 56 L 36 56 L 36 64 L 28 64 L 28 72 L 20 72 L 20 80" />
      <path d="M 58 56 L 64 56 L 64 64 L 72 64 L 72 72 L 80 72 L 80 80" />
      <circle cx="50" cy="22" r="5" fill="#27F3A9" stroke="none" />
      <circle cx="20" cy="84" r="5" fill="#27F3A9" stroke="none" />
      <circle cx="80" cy="84" r="5" fill="#27F3A9" stroke="none" />
      <circle cx="50" cy="54" r="6" fill="#27F3A9" stroke="none" />
    </svg>
  );
}
