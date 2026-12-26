import type { ReactNode } from "react";

type PageIntroProps = {
  title: string;
  children?: ReactNode;
};

/** Shared opening block for inner pages, so every page starts on the same rhythm. */
export function PageIntro({ title, children }: PageIntroProps) {
  return (
    <section className="container-page pb-12 pt-10 md:pb-20 md:pt-20">
      <div className="grid gap-6 md:grid-cols-12 md:items-end md:gap-8">
        <h1 className="display text-h1 md:col-span-8">{title}</h1>
        {children && <div className="lede md:col-span-4">{children}</div>}
      </div>
    </section>
  );
}
