import Image from "next/image";
import type { ProjectImageInput, ProjectItem } from "@/data/portfolio";
import { TableauEmbedFrame } from "@/components/projects/tableau-embed-frame";

interface ProjectPreviewProps {
  project: ProjectItem;
  displayNumber: string;
}

function resolvePreviewImage(
  input: ProjectImageInput | undefined,
  title: string,
): { src: string; alt: string } | null {
  if (!input) {
    return null;
  }

  if (typeof input === "string") {
    const trimmed = input.trim();
    return trimmed.length > 0
      ? { src: trimmed, alt: `Preview of ${title}` }
      : null;
  }

  const trimmed = input.src.trim();
  if (trimmed.length === 0) {
    return null;
  }

  return {
    src: trimmed,
    alt: input.alt?.trim() || `Preview of ${title}`,
  };
}

export function ProjectPreview({
  project,
  displayNumber,
}: ProjectPreviewProps) {
  if (project.embed) {
    const badgeLabel = project.embed.label ?? "Interactive Tableau Dashboard";

    return (
      <div className="overflow-hidden rounded-xl border border-silver-200/14 bg-navy-950/85 shadow-[inset_0_1px_0_0_rgba(204,208,207,0.12),0_18px_40px_-16px_rgba(6,20,27,0.9)]">
        <div className="flex items-center justify-between gap-3 border-b border-silver-200/10 bg-navy-900/75 px-3 py-3 backdrop-blur-md sm:gap-4 sm:px-4">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-silver-200 shadow-[0_0_8px_rgba(204,208,207,0.55)]"
            />
            <span className="truncate font-mono text-[10px] tracking-[0.06em] text-silver-200 uppercase sm:text-[11px] sm:tracking-[0.12em]">
              {badgeLabel}
            </span>
          </div>
          <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-silver-400/80 tabular-nums">
            {displayNumber}
          </span>
        </div>

        <TableauEmbedFrame embed={project.embed} />
      </div>
    );
  }

  const resolvedImage = resolvePreviewImage(
    project.previewImage,
    project.title,
  );

  return (
    <div className="overflow-hidden rounded-xl border border-silver-200/12 bg-navy-950/75 shadow-[inset_0_1px_0_0_rgba(204,208,207,0.10)]">
      <div className="flex items-center justify-between gap-4 border-b border-silver-200/10 bg-navy-900/65 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full border border-silver-200/30 bg-navy-950/80"
          />
          <span className="truncate font-mono text-[11px] tracking-[0.12em] text-silver-400 uppercase">
            {project.category}
          </span>
        </div>
        <span className="shrink-0 font-mono text-[11px] tracking-[0.14em] text-silver-400/80 tabular-nums">
          {displayNumber}
        </span>
      </div>

      {resolvedImage ? (
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-navy-950">
          <Image
            src={resolvedImage.src}
            alt={resolvedImage.alt}
            fill
            sizes="(min-width: 1024px) 42rem, (min-width: 768px) 45vw, 92vw"
            className="object-cover object-top transition-transform duration-300 group-hover/card:scale-[1.015] motion-reduce:transform-none"
          />
        </div>
      ) : (
        <div
          role="img"
          aria-label={`Visual preview placeholder for ${project.title}`}
          className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-navy-950 p-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(74,92,106,0.22)_0%,rgba(37,55,69,0.10)_48%,transparent_78%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-lg border border-silver-200/[0.06]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-1/2 h-px bg-silver-200/[0.05]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-4 left-1/2 w-px bg-silver-200/[0.05]"
          />

          <div className="relative z-10 flex max-w-sm flex-col items-center gap-2 rounded-lg border border-silver-200/12 bg-navy-900/55 px-5 py-4 text-center shadow-[inset_0_1px_0_0_rgba(204,208,207,0.12)] backdrop-blur-md">
            <span className="font-mono text-[10px] tracking-[0.18em] text-silver-400 uppercase">
              {project.category}
            </span>
            <p className="text-sm font-medium tracking-[-0.01em] text-silver-200 text-balance sm:text-base">
              {project.title}
            </p>
            {project.tools.length > 0 ? (
              <p
                translate="no"
                className="font-mono text-[11px] tracking-[0.08em] text-silver-400"
              >
                {project.tools.join(" · ")}
              </p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
