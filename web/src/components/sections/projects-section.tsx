import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ProjectCard } from "@/components/projects/project-card";
import {
  SectionHeading,
  SectionIndex,
  SectionRoot,
} from "@/components/ui/section";

export function ProjectsSection() {
  const { projects } = PORTFOLIO_DATA;
  const hasMultipleProjects = projects.items.length > 1;

  return (
    <SectionRoot id="projects" ariaLabelledBy="projects-heading">
      <div className="border-t border-silver-200/10 pt-10 sm:pt-14">
        <div className="flex flex-col gap-3">
          <SectionIndex value={projects.index} />
          <SectionHeading id="projects-heading">{projects.title}</SectionHeading>
        </div>

        <div className="relative mt-10 sm:mt-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_top_right,rgba(74,92,106,0.22)_0%,rgba(37,55,69,0.10)_52%,transparent_78%)] blur-3xl"
          />

          {projects.items.length > 0 ? (
            <div
              className={
                hasMultipleProjects
                  ? "grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7"
                  : "grid grid-cols-1 gap-7"
              }
            >
              {projects.items.map((project, index) => (
                <ProjectCard
                  key={project.id ?? `${project.title}-${index}`}
                  project={project}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-2xl p-6 text-sm text-silver-400">
              Projects will appear here as they are added.
            </div>
          )}
        </div>
      </div>
    </SectionRoot>
  );
}
