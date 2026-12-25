import type { ProjectItem } from "@/data/portfolio";
import { ProjectPreview } from "@/components/projects/project-preview";
import { ExternalActionLink } from "@/components/ui/action-link";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  className?: string;
}

export function ProjectCard({ project, index, className }: ProjectCardProps) {
  const displayNumber = String(index + 1).padStart(2, "0");
  const ctaLabel = project.ctaLabel ?? "View Project";
  const isEmbeddedShowcase = Boolean(project.embed);

  return (
    <article
      className={`group/card glass-panel relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-6 lg:p-8 ${
        isEmbeddedShowcase ? "md:col-span-2" : ""
      } ${className ?? ""}`.trim()}
    >
      <span
        aria-hidden="true"
        className="glass-sheen pointer-events-none absolute inset-x-10 top-0 h-px"
      />

      <div className="space-y-6">
        <ProjectPreview project={project} displayNumber={displayNumber} />

        <div className="min-w-0 max-w-3xl space-y-2.5">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-silver-400 uppercase">
            <span className="tabular-nums">{displayNumber}</span>
            <span aria-hidden="true" className="text-silver-400/50">
              /
            </span>
            <span>{project.category}</span>
          </div>

          <h3 className="text-xl font-medium tracking-[-0.015em] text-silver-200 text-balance sm:text-2xl">
            {project.title}
          </h3>

          <p className="text-base leading-7 text-silver-400 text-pretty">
            {project.description}
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-silver-200/10 pt-5">
        {project.tools.length > 0 ? (
          <ul
            aria-label={`Tools used in ${project.title}`}
            className="flex flex-wrap items-center gap-2"
          >
            {project.tools.map((tool) => (
              <li
                key={tool}
                translate="no"
                className="rounded-md border border-silver-200/12 bg-navy-900/60 px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-silver-200"
              >
                {tool}
              </li>
            ))}
          </ul>
        ) : (
          <span />
        )}

        <div className="shrink-0">
          <ExternalActionLink
            href={project.url}
            ariaLabel={`${ctaLabel}: ${project.title} (opens in a new tab)`}
          >
            {ctaLabel}
          </ExternalActionLink>
        </div>
      </div>
    </article>
  );
}
