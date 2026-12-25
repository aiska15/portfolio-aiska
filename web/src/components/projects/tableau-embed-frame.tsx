"use client";

import { useState } from "react";
import type { ProjectEmbed } from "@/data/portfolio";

interface TableauEmbedFrameProps {
  embed: ProjectEmbed;
}

export function TableauEmbedFrame({ embed }: TableauEmbedFrameProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="relative h-[480px] w-full overflow-hidden bg-navy-950 sm:h-[580px] lg:aspect-[16/10] lg:h-auto lg:min-h-[660px]">
      {!isLoaded ? (
        <div
          aria-live="polite"
          className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-center gap-2 bg-navy-950 px-6 text-center"
        >
          <span className="font-mono text-xs tracking-[0.16em] text-silver-400 uppercase">
            Loading interactive dashboard…
          </span>
        </div>
      ) : null}

      <iframe
        src={embed.src}
        title={embed.title}
        loading="lazy"
        allow="fullscreen"
        allowFullScreen
        onLoad={() => setIsLoaded(true)}
        className="relative z-10 block h-full w-full border-0 bg-transparent"
      />
    </div>
  );
}
