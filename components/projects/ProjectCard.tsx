import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { SitePhoto } from "@/components/site/SitePhoto";
import {
  formatProjectCardMeta,
  type Project,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  index?: number;
  batchReveal?: boolean;
  /** Image-forward panel for homepage mosaic (no below-image chrome). */
  variant?: "default" | "panel";
  aspect?: Project["aspect"];
  className?: string;
};

export function ProjectCard({
  project,
  index = 0,
  batchReveal = false,
  variant = "default",
  aspect,
  className,
}: ProjectCardProps) {
  const resolvedAspect = aspect ?? project.aspect;

  const content =
    variant === "panel" ? (
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "group relative block h-full cursor-pointer overflow-hidden",
          batchReveal && "gsap-reveal-item reveal-hidden"
        )}
      >
        <SitePhoto
          src={project.coverImage}
          alt={project.title}
          aspect={resolvedAspect}
          scrim={false}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
          className="h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] [&>div]:h-full [&>div]:border-0"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151717]/75 via-[#151717]/15 to-transparent opacity-80 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-95" />
        <ArrowUpRight
          aria-hidden
          className="absolute top-4 right-4 size-5 text-white/90 drop-shadow transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
          <p className="label-mono text-white/70">
            {formatProjectCardMeta(project)}
          </p>
          <h3 className="mt-1.5 text-lg font-medium tracking-[-0.02em] text-white md:text-xl">
            {project.title}
          </h3>
          <p className="mt-2 max-h-none overflow-visible text-sm leading-snug text-white/80 opacity-100 max-md:mt-2 md:mt-0 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:mt-2 md:group-hover:max-h-16 md:group-hover:opacity-100">
            {project.scope}
          </p>
        </div>
      </Link>
    ) : (
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "group flex h-full cursor-pointer flex-col",
          batchReveal && "gsap-reveal-item reveal-hidden"
        )}
      >
        <div className="relative overflow-hidden">
          <SitePhoto
            src={project.coverImage}
            alt={project.title}
            aspect={resolvedAspect}
            scrim={false}
            className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] [&>div]:border-0"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151717]/55 via-transparent to-transparent opacity-100 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:opacity-0 md:group-hover:opacity-100" />
          <ArrowUpRight
            aria-hidden
            className="absolute top-4 right-4 size-5 text-white drop-shadow transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <p className="absolute right-4 bottom-4 left-4 translate-y-0 text-sm leading-snug text-white opacity-100 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
            {project.scope}
          </p>
        </div>
        <div className="border-b border-hairline py-4 transition-[padding] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:pb-6">
          <h3 className="text-lg font-medium tracking-[-0.02em] text-charcoal md:text-xl">
            {project.title}
          </h3>
          <p className="label-mono mt-2 text-steel-dark">
            {formatProjectCardMeta(project)}
          </p>
          <p className="mt-2 max-h-none overflow-visible text-sm text-steel-dark opacity-100 md:mt-2 md:max-h-0 md:overflow-hidden md:opacity-0 md:transition-all md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:mt-3 md:group-hover:max-h-20 md:group-hover:opacity-100">
            {project.scope}
          </p>
        </div>
      </Link>
    );

  const shellClass = cn(
    "group",
    variant === "default" && project.gridClass,
    className
  );

  if (batchReveal) {
    return <div className={shellClass}>{content}</div>;
  }

  return (
    <Reveal delay={index * 40} className={shellClass}>
      {content}
    </Reveal>
  );
}
