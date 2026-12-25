import type { ReactNode } from "react";
import type { SectionId } from "@/data/portfolio";

interface SectionRootProps {
  id: SectionId;
  ariaLabelledBy: string;
  children: ReactNode;
  className?: string;
}

export function SectionRoot({
  id,
  ariaLabelledBy,
  children,
  className,
}: SectionRootProps) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`relative scroll-mt-24 py-20 sm:py-28 ${className ?? ""}`.trim()}
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-10 lg:px-12">
        {children}
      </div>
    </section>
  );
}

interface SectionLayoutProps {
  children: ReactNode;
}

export function SectionLayout({ children }: SectionLayoutProps) {
  return (
    <div className="grid grid-cols-1 gap-10 border-t border-silver-200/10 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-12">
      {children}
    </div>
  );
}

interface SectionRailProps {
  children: ReactNode;
}

export function SectionRail({ children }: SectionRailProps) {
  return (
    <div className="flex flex-col gap-3 lg:col-span-4 lg:pr-6">{children}</div>
  );
}

interface SectionIndexProps {
  value: string;
}

export function SectionIndex({ value }: SectionIndexProps) {
  return (
    <span className="font-mono text-xs tracking-[0.18em] text-silver-400 tabular-nums">
      {value}
    </span>
  );
}

interface SectionHeadingProps {
  id: string;
  children: ReactNode;
}

export function SectionHeading({ id, children }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="text-2xl font-medium tracking-[-0.02em] text-silver-200 text-balance sm:text-[1.75rem]"
    >
      {children}
    </h2>
  );
}

interface SectionContentProps {
  children: ReactNode;
}

export function SectionContent({ children }: SectionContentProps) {
  return <div className="min-w-0 lg:col-span-8">{children}</div>;
}
