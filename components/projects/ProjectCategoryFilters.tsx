"use client";

import {
  projectFilterLabel,
  projectFilters,
  type ProjectFilter,
} from "@/lib/data/projects";
import { cn } from "@/lib/utils";

type ProjectCategoryFiltersProps = {
  activeFilter: ProjectFilter;
  onChange: (filter: ProjectFilter) => void;
  className?: string;
};

export function ProjectCategoryFilters({
  activeFilter,
  onChange,
  className,
}: ProjectCategoryFiltersProps) {
  return (
    <nav
      className={cn("flex flex-wrap gap-2 sm:gap-2.5", className)}
      aria-label="Project categories"
    >
      {projectFilters.map((filter) => {
        const isActive = activeFilter === filter;
        return (
          <button
            key={filter}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter)}
            className={cn(
              "label-mono min-h-11 shrink-0 cursor-pointer border px-3 py-2.5 text-left uppercase transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:px-4",
              isActive
                ? "border-charcoal text-charcoal"
                : "border-hairline text-steel-dark hover:border-charcoal/40 hover:text-charcoal"
            )}
          >
            {projectFilterLabel(filter)}
          </button>
        );
      })}
    </nav>
  );
}
