import Image from "next/image";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  SectionContent,
  SectionHeading,
  SectionIndex,
  SectionLayout,
  SectionRail,
  SectionRoot,
} from "@/components/ui/section";

export function AboutSection() {
  const { about } = PORTFOLIO_DATA;

  return (
    <SectionRoot id="about" ariaLabelledBy="about-heading">
      <SectionLayout>
        <SectionRail>
          <SectionIndex value={about.index} />
          <SectionHeading id="about-heading">{about.title}</SectionHeading>
        </SectionRail>

        <SectionContent>
          <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:gap-10">
            <div className="relative w-fit shrink-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 rounded-2xl bg-steel-600/25 blur-xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-xl p-2">
                <span
                  aria-hidden="true"
                  className="glass-sheen pointer-events-none absolute inset-x-4 top-0 h-px"
                />
                {about.photo.src ? (
                  <div className="h-28 w-28 overflow-hidden rounded-lg border border-silver-200/14 bg-navy-900 sm:h-32 sm:w-32">
                    <Image
                      src={about.photo.src}
                      alt={about.photo.alt}
                      width={about.photo.width}
                      height={about.photo.height}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-28 w-28 items-center justify-center rounded-lg border border-silver-200/12 bg-navy-900/70 p-2 sm:h-32 sm:w-32"
                  >
                    <div className="h-full w-full rounded-sm border border-silver-200/10" />
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0 max-w-2xl space-y-5">
              <p className="text-xl leading-snug font-medium tracking-[-0.015em] text-silver-200 text-pretty sm:text-2xl">
                {about.lead}
              </p>
              {about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-7 text-silver-400 text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </SectionContent>
      </SectionLayout>
    </SectionRoot>
  );
}
