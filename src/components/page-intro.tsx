import type { ReactNode } from "react";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  children?: ReactNode;
};

/** Shared opening block for inner pages, so every page starts on the same rhythm. */
export function PageIntro({ eyebrow, title, children }: PageIntroProps) {
  return (
    <section className="container-page pb-16 pt-12 md:pb-24 md:pt-20">
      <p className="eyebrow motion-safe:animate-fade-in">{eyebrow}</p>
      <div className="mt-8 grid gap-8 md:mt-10 md:grid-cols-12 md:items-end">
        <h1 className="display text-h1 md:col-span-8">
          <span className="mask-line">
            <span>{title}</span>
          </span>
        </h1>
        {children && (
          <div
            className="lede md:col-span-4 motion-safe:animate-fade-up"
            style={{ animationDelay: "250ms" }}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
