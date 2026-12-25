import { PORTFOLIO_DATA } from "@/data/portfolio";
import {
  PrimaryActionLink,
  SecondaryActionLink,
} from "@/components/ui/action-link";

export function HeroSection() {
  const { hero } = PORTFOLIO_DATA;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative scroll-mt-24 flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 h-[26rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(74,92,106,0.30)_0%,rgba(37,55,69,0.14)_48%,transparent_74%)] blur-3xl sm:h-[32rem] sm:w-[40rem]" />
        <div className="absolute top-1/4 right-[-10%] h-[22rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(155,168,171,0.11)_0%,rgba(37,55,69,0.18)_50%,transparent_76%)] blur-3xl sm:h-[28rem] sm:w-[34rem]" />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 sm:px-10 lg:px-12">
        <div className="max-w-4xl">
          <div className="mb-8 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-silver-200/25" />
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-silver-400">
              {hero.eyebrow}
            </p>
          </div>

          <h1 id="hero-heading" className="flex flex-col gap-4 sm:gap-5">
            <span className="text-lg font-medium tracking-[-0.01em] text-silver-400 sm:text-xl">
              {hero.name}
            </span>
            <span className="text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-silver-200 text-balance sm:text-6xl lg:text-[4.25rem]">
              {hero.headlineLead}{" "}
              <span className="text-silver-400">{hero.headlineAccent}</span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-relaxed text-silver-400 text-pretty sm:mt-10 sm:text-lg sm:leading-8">
            {hero.intro}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4 sm:mt-12">
            <PrimaryActionLink href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </PrimaryActionLink>
            <SecondaryActionLink href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </SecondaryActionLink>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 w-full max-w-6xl px-6 sm:mt-20 sm:px-10 lg:px-12">
        <div className="flex flex-col gap-3 border-t border-silver-200/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs tracking-[0.12em] text-silver-400 uppercase">
            {hero.focusAreas.map((area, index) => (
              <span key={area} className="inline-flex items-center gap-6">
                {index > 0 ? (
                  <span
                    aria-hidden="true"
                    className="hidden h-3 w-px bg-silver-200/15 sm:inline-block"
                  />
                ) : null}
                <span>{area}</span>
              </span>
            ))}
          </div>
          <a
            href="#about"
            className="inline-flex w-fit touch-manipulation items-center gap-2 font-mono text-xs tracking-[0.16em] text-silver-400 uppercase transition-colors duration-200 hover:text-silver-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-silver-400"
          >
            <span>Scroll</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
