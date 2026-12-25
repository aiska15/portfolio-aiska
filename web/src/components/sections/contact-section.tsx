import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  SectionContent,
  SectionHeading,
  SectionIndex,
  SectionLayout,
  SectionRail,
  SectionRoot,
} from "@/components/ui/section";

const LINK_ARROW_ICON = (
  <svg
    aria-hidden="true"
    width="15"
    height="15"
    viewBox="0 0 16 16"
    fill="none"
    className="shrink-0 text-silver-400 transition-[transform,color] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-silver-200 motion-reduce:transform-none"
  >
    <path
      d="M4.75 11.25L11.25 4.75M11.25 4.75H6.25M11.25 4.75V9.75"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
    />
  </svg>
);

export function ContactSection() {
  const { contact } = PORTFOLIO_DATA;

  return (
    <SectionRoot id="contact" ariaLabelledBy="contact-heading">
      <SectionLayout>
        <SectionRail>
          <SectionIndex value={contact.index} />
          <SectionHeading id="contact-heading">{contact.title}</SectionHeading>
        </SectionRail>

        <SectionContent>
          <div className="relative max-w-2xl space-y-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 top-16 bottom-0 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_bottom_left,rgba(74,92,106,0.18)_0%,rgba(37,55,69,0.08)_55%,transparent_80%)] blur-2xl"
            />
            <div className="space-y-3">
              <p className="text-2xl font-medium tracking-[-0.02em] text-silver-200 text-balance sm:text-3xl">
                {contact.heading}
              </p>
              <p className="text-base leading-7 text-silver-400 text-pretty">
                {contact.summary}
              </p>
            </div>

            <ul className="space-y-3.5">
              {contact.channels.map((channel) => (
                <li key={channel.id}>
                  <a
                    href={channel.href}
                    target={channel.external ? "_blank" : undefined}
                    rel={channel.external ? "noopener noreferrer" : undefined}
                    className="group glass-tile glass-tile-interactive flex touch-manipulation items-center justify-between gap-4 rounded-xl px-5 py-4 transition-[background-color,border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400 motion-reduce:transform-none sm:px-6"
                  >
                    <div className="flex min-w-0 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                      <span
                        translate="no"
                        className="w-24 shrink-0 font-mono text-xs tracking-[0.14em] text-silver-400 uppercase"
                      >
                        {channel.label}
                      </span>
                      <span className="truncate text-sm font-medium text-silver-200 sm:text-base">
                        {channel.displayValue}
                      </span>
                    </div>
                    {LINK_ARROW_ICON}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </SectionContent>
      </SectionLayout>
    </SectionRoot>
  );
}
