import type { CSSProperties, ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
  id?: string;
};

/**
 * Fades an element in as it scrolls into view. Visible by default; see
 * the `[data-reveal]` rules in globals.css and <RevealObserver />.
 */
export function Reveal({ children, as: Tag = "div", delay = 0, className, id }: RevealProps) {
  const style = delay ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : undefined;

  return (
    <Tag id={id} data-reveal="" className={className} style={style}>
      {children}
    </Tag>
  );
}
