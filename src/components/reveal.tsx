import type { ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  id?: string;
};

/**
 * Fades an element in as it scrolls into view. Visible by default; see
 * the `[data-reveal]` rules in globals.css and <RevealObserver />.
 * For content below the fold only: anything visible on load should paint at once.
 */
export function Reveal({ children, as: Tag = "div", className, id }: RevealProps) {
  return (
    <Tag id={id} data-reveal="" className={className}>
      {children}
    </Tag>
  );
}
