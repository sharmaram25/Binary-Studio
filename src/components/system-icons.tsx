type IconProps = {
  className?: string;
};

function IconFrame({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span
      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/18 bg-[linear-gradient(145deg,rgba(79,70,229,0.12),rgba(148,163,184,0.12),rgba(255,255,255,0.92))] text-accent ${
        className ?? ""
      }`}
    >
      {children}
    </span>
  );
}

export function ArchitectureIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <rect x="4" y="4" width="6" height="6" rx="1.5" />
        <rect x="14" y="4" width="6" height="6" rx="1.5" />
        <rect x="9" y="14" width="6" height="6" rx="1.5" />
        <path d="M7 10v2a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-2" />
      </svg>
    </IconFrame>
  );
}

export function PerformanceIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M5 15a7 7 0 1 1 14 0" />
        <path d="M12 12l4-3" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    </IconFrame>
  );
}

export function ScaleIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M5 18h14" />
        <path d="M6 18V8h4v10" />
        <path d="M11 18V5h4v13" />
        <path d="M16 18v-7h2v7" />
      </svg>
    </IconFrame>
  );
}

export function ApiIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M8 8l-3 4 3 4" />
        <path d="M16 8l3 4-3 4" />
        <path d="M13.5 5l-3 14" />
      </svg>
    </IconFrame>
  );
}

export function ShieldIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 4l7 3v5c0 4.4-2.9 7.7-7 8.9-4.1-1.2-7-4.5-7-8.9V7l7-3z" />
        <path d="M9.5 12.5l1.6 1.6 3-3" />
      </svg>
    </IconFrame>
  );
}

export function DeployIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M12 3v11" />
        <path d="M8.5 7.5L12 4l3.5 3.5" />
        <rect x="4" y="14" width="16" height="6" rx="2" />
      </svg>
    </IconFrame>
  );
}

export function WorkflowIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="6" cy="6" r="2.2" />
        <circle cx="18" cy="12" r="2.2" />
        <circle cx="6" cy="18" r="2.2" />
        <path d="M8 7.4l8 3.2" />
        <path d="M8 16.6l8-3.2" />
      </svg>
    </IconFrame>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4l3 2" />
      </svg>
    </IconFrame>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M5 12.5l4 4L19 7" />
      </svg>
    </IconFrame>
  );
}

export function DeveloperIcon({ className }: IconProps) {
  return (
    <IconFrame className={className}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d="M8 8l-3 4 3 4" />
        <path d="M16 8l3 4-3 4" />
        <path d="M10 19h4" />
      </svg>
    </IconFrame>
  );
}