type LogoMarkProps = {
  className?: string;
  title?: string;
};

export function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect x="2" y="2" width="28" height="28" rx="8" stroke="currentColor" strokeWidth="2" />
      <circle cx="11.5" cy="16" r="5.5" stroke="currentColor" strokeWidth="2" />
      <rect x="18.5" y="9" width="4" height="14" rx="1.4" fill="currentColor" />
    </svg>
  );
}
