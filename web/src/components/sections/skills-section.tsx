import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  SectionContent,
  SectionHeading,
  SectionIndex,
  SectionLayout,
  SectionRail,
  SectionRoot,
} from "@/components/ui/section";

export function SkillsSection() {
  const { skills } = PORTFOLIO_DATA;

  return (
    <SectionRoot id="skills" ariaLabelledBy="skills-heading">
      <SectionLayout>
        <SectionRail>
          <SectionIndex value={skills.index} />
          <SectionHeading id="skills-heading">{skills.title}</SectionHeading>
        </SectionRail>

        <SectionContent>
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(74,92,106,0.16)_0%,rgba(37,55,69,0.08)_50%,transparent_75%)] blur-2xl"
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-7">
              {skills.groups.map((group) => (
                <div
                  key={group.category}
                  className="glass-panel relative min-w-0 overflow-hidden rounded-xl p-6 sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="glass-sheen pointer-events-none absolute inset-x-6 top-0 h-px"
                  />
                  <h3 className="border-b border-silver-200/12 pb-3.5 font-mono text-xs tracking-[0.14em] text-silver-400 uppercase">
                    {group.category}
                  </h3>
                  <ul className="mt-1 divide-y divide-silver-200/[0.08]">
                    {group.items.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-baseline justify-between gap-4 py-3.5 last:pb-0"
                      >
                        <span
                          translate="no"
                          className="text-base font-medium text-silver-200"
                        >
                          {item}
                        </span>
                        <span className="font-mono text-xs text-silver-400/75 tabular-nums">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </SectionContent>
      </SectionLayout>
    </SectionRoot>
  );
}
