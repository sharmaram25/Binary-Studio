import Link from "next/link";

type LogoMarkProps = {
  className?: string;
  title?: string;
};

type LogoProps = {
  variant?: "full" | "stacked" | "icon";
  tone?: "primary" | "inverse" | "accent";
  className?: string;
  markClassName?: string;
  textClassName?: string;
  asLink?: boolean;
};

function toneClass(tone: NonNullable<LogoProps["tone"]>) {
  if (tone === "inverse") {
    return "text-white";
  }

  if (tone === "accent") {
    return "text-accent";
  }

  return "text-primaryText";
}

export function LogoMark({ className, title = "Binary Studio mark" }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      role="img"
      aria-label={title}
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2" y="2" width="28" height="28" rx="8" stroke="currentColor" strokeWidth="2" />
      <circle cx="11.5" cy="16" r="5.5" stroke="currentColor" strokeWidth="2" />
      <rect x="18.5" y="9" width="4" height="14" rx="1.4" fill="currentColor" />
    </svg>
  );
}

function LogoWordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="font-heading font-medium tracking-[0.01em]">Binary</span>
      <span className="ml-1.5 font-heading font-medium tracking-[0.01em] opacity-85">Studio</span>
    </span>
  );
}

export function Logo({
  variant = "full",
  tone = "primary",
  className,
  markClassName,
  textClassName,
  asLink = false,
}: LogoProps) {
  const content = (
    <span
      className={`${toneClass(tone)} ${
        variant === "stacked" ? "inline-flex flex-col items-center gap-2.5" : "inline-flex items-center gap-2.5"
      } ${className ?? ""}`}
    >
      <LogoMark className={`${variant === "icon" ? "h-8 w-8" : "h-7 w-7"} ${markClassName ?? ""}`} />
      {variant !== "icon" && (
        <LogoWordmark
          className={`${
            variant === "stacked"
              ? "text-[0.9rem] uppercase tracking-[0.1em]"
              : "text-[0.96rem] leading-none"
          } ${textClassName ?? ""}`}
        />
      )}
    </span>
  );

  if (asLink) {
    return (
      <Link href="/" aria-label="Binary Studio Home">
        {content}
      </Link>
    );
  }

  return content;
}
