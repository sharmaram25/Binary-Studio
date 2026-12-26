import Image from "next/image";
import { ArrowUpRight, LinkedIn } from "@/components/ui/icons";
import { site } from "@/lib/site";

const iconLink =
  "grid h-11 w-11 place-items-center rounded-full border border-line-strong transition-colors duration-200 hover:border-ink hover:bg-ink hover:text-paper";

type FounderCardProps = {
  className?: string;
  /** Leave the photo out where the portrait is already in view. */
  showPhoto?: boolean;
};

/** Name, role and public profiles of the person clients deal with. */
export function FounderCard({ className = "", showPhoto = true }: FounderCardProps) {
  const { founder } = site;
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex items-center gap-4">
        {showPhoto && (
          <Image
            src={founder.avatar}
            alt=""
            width={64}
            height={64}
            className="h-16 w-16 flex-none rounded-full object-cover"
          />
        )}
        <div>
          <p className="font-medium">{founder.name}</p>
          <p className="text-sm text-muted">{founder.role}</p>
        </div>
      </div>
      <div className="flex gap-2">
        <a
          href={founder.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${founder.name} on LinkedIn`}
          className={iconLink}
        >
          <LinkedIn className="h-3.5 w-3.5" />
        </a>
        <a
          href={founder.portfolio}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${founder.name}’s portfolio`}
          className={iconLink}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
