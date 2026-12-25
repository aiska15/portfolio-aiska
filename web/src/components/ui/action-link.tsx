import type { ReactNode } from "react";

const ARROW_RIGHT_ICON = (
  <svg
    aria-hidden="true"
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
  >
    <path
      d="M3.5 8H12.5M12.5 8L8.75 4.25M12.5 8L8.75 11.75"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
    />
  </svg>
);

const ARROW_UP_RIGHT_ICON = (
  <svg
    aria-hidden="true"
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
  >
    <path
      d="M4.75 11.25L11.25 4.75M11.25 4.75H6.25M11.25 4.75V9.75"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
    />
  </svg>
);

interface ActionLinkProps {
  href: string;
  children: ReactNode;
}

export function PrimaryActionLink({ href, children }: ActionLinkProps) {
  return (
    <a
      href={href}
      className="group inline-flex touch-manipulation items-center justify-center gap-2.5 rounded-lg bg-silver-200 px-5 py-3 text-sm font-medium text-navy-950 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.45),0_10px_24px_-8px_rgba(6,20,27,0.85)] transition-[background-color,color,box-shadow] duration-200 hover:bg-silver-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400"
    >
      <span>{children}</span>
      {ARROW_RIGHT_ICON}
    </a>
  );
}

export function SecondaryActionLink({ href, children }: ActionLinkProps) {
  return (
    <a
      href={href}
      className="group glass-tile glass-tile-interactive inline-flex touch-manipulation items-center justify-center gap-2.5 rounded-lg px-5 py-3 text-sm font-medium text-silver-200 transition-[background-color,border-color,box-shadow,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400"
    >
      <span>{children}</span>
    </a>
  );
}

interface ExternalActionLinkProps extends ActionLinkProps {
  ariaLabel?: string;
}

export function ExternalActionLink({
  href,
  children,
  ariaLabel,
}: ExternalActionLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="group glass-tile glass-tile-interactive inline-flex touch-manipulation items-center justify-center gap-2.5 rounded-lg px-5 py-2.5 text-sm font-medium text-silver-200 transition-[background-color,border-color,box-shadow,color] duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400"
    >
      <span>{children}</span>
      {ARROW_UP_RIGHT_ICON}
    </a>
  );
}
