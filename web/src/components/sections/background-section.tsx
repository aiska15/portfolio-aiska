import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  SectionContent,
  SectionHeading,
  SectionIndex,
  SectionLayout,
  SectionRail,
  SectionRoot,
} from "@/components/ui/section";

export function BackgroundSection() {
  const { background } = PORTFOLIO_DATA;

  return (
    <SectionRoot id="background" ariaLabelledBy="background-heading">
      <SectionLayout>
        <SectionRail>
          <SectionIndex value={background.index} />
          <SectionHeading id="background-heading">
            {background.title}
          </SectionHeading>
        </SectionRail>

        <SectionContent>
          <div className="relative max-w-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-5 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_left,rgba(74,92,106,0.16)_0%,rgba(37,55,69,0.06)_55%,transparent_80%)] blur-2xl"
            />
            <div className="glass-panel relative overflow-hidden rounded-xl p-6 sm:p-8">
              <span
                aria-hidden="true"
                className="glass-sheen pointer-events-none absolute inset-x-8 top-0 h-px"
              />
              <h3 className="border-b border-silver-200/12 pb-3.5 font-mono text-xs tracking-[0.14em] text-silver-400 uppercase">
                {background.subsectionTitle}
              </h3>

              <ol className="divide-y divide-silver-200/[0.08]">
                {background.education.map((entry) => (
                  <li
                    key={entry.institution}
                    className="pt-6 pb-0 first:pt-6 [&:not(:last-child)]:pb-6"
                  >
                    <p className="text-lg font-medium tracking-[-0.01em] text-silver-200">
                      {entry.institution}
                    </p>
                    <p className="mt-1 text-sm font-medium text-silver-400">
                      {entry.fieldOfStudy}
                    </p>
                    <p className="mt-1 text-sm text-silver-400">
                      {entry.focus}
                    </p>
                    <p className="mt-3 text-base leading-7 text-silver-400 text-pretty">
                      {entry.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </SectionContent>
      </SectionLayout>
    </SectionRoot>
  );
}
