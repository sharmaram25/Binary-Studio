type IconProps = {
  className?: string;
};

export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.8" />
      <path d="m5.5 7 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden>
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854V1.146zM4.943 13.394V6.169H2.542v7.225h2.401zM3.742 5.182c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.341-1.248-.821 0-1.358.54-1.358 1.248 0 .694.521 1.248 1.326 1.248h.015zm3.523 8.212h2.401V9.359c0-.216.016-.432.08-.586.175-.431.574-.878 1.244-.878.878 0 1.23.662 1.23 1.633v3.866h2.401V9.251c0-2.22-1.198-3.253-2.796-3.253-1.294 0-1.87.712-2.193 1.21h.016V6.169h-2.4c.031.678 0 7.225 0 7.225z" />
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.82-.26.82-.58v-2.2c-3.34.72-4.04-1.42-4.04-1.42a3.18 3.18 0 0 0-1.34-1.75c-1.1-.76.08-.74.08-.74a2.52 2.52 0 0 1 1.84 1.24 2.57 2.57 0 0 0 3.5 1 2.58 2.58 0 0 1 .77-1.61c-2.67-.3-5.48-1.33-5.48-5.92a4.64 4.64 0 0 1 1.23-3.21 4.32 4.32 0 0 1 .12-3.17s1-.32 3.3 1.23a11.4 11.4 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.45 1 .5 2.13.12 3.17a4.64 4.64 0 0 1 1.23 3.2c0 4.6-2.8 5.63-5.5 5.92a2.9 2.9 0 0 1 .82 2.25v3.33c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.9" r="1" fill="currentColor" />
    </svg>
  );
}

export function PortfolioIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <path d="M3 12h18" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 3a9 9 0 0 1 0 18" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 3a9 9 0 0 0 0 18" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}