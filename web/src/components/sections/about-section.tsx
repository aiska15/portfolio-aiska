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
          <div
            className={`flex flex-col gap-8 sm:flex-row sm:gap-10 lg:gap-12 ${
              about.paragraphs.length > 0 ? "sm:items-start" : "sm:items-center"
            }`}
          >
            <div className="relative w-52 shrink-0 sm:w-60 lg:w-72">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-steel-600/25 blur-xl"
              />
              <div className="glass-panel relative overflow-hidden rounded-2xl p-2.5 sm:p-3">
                <span
                  aria-hidden="true"
                  className="glass-sheen pointer-events-none absolute inset-x-6 top-0 h-px"
                />
                {about.photo.src ? (
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-xl border border-silver-200/14 bg-navy-900">
                    <Image
                      src={about.photo.src}
                      alt={about.photo.alt}
                      width={about.photo.width}
                      height={about.photo.height}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex aspect-[4/5] w-full items-center justify-center rounded-xl border border-silver-200/12 bg-navy-900/70 p-3"
                  >
                    <div className="h-full w-full rounded-lg border border-silver-200/10" />
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0 max-w-2xl space-y-5">
              <p className="text-xl leading-snug font-medium tracking-[-0.015em] text-silver-200 text-pretty sm:text-2xl">
                {about.lead}
              </p>
              {about.paragraphs.length > 0
                ? about.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-base leading-7 text-silver-400 text-pretty"
                    >
                      {paragraph}
                    </p>
                  ))
                : null}
            </div>
          </div>
        </SectionContent>
      </SectionLayout>
    </SectionRoot>
  );
}
