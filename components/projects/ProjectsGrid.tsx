"use client";

import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCategoryFilters } from "@/components/projects/ProjectCategoryFilters";
import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import {
  projects,
  type Project,
  type ProjectFilter,
} from "@/lib/data/projects";

type ProjectsGridProps = {
  items?: Project[];
  showFilters?: boolean;
  title?: string;
  description?: string;
  limit?: number;
};

export function ProjectsGrid({
  items = projects,
  showFilters = true,
  title = "Built across Gujarat — residential, commercial, and infrastructure.",
  description,
  limit,
}: ProjectsGridProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const filteredProjects = useMemo(() => {
    const base =
      activeFilter === "All"
        ? items
        : items.filter((project) => project.category === activeFilter);
    return limit ? base.slice(0, limit) : base;
  }, [activeFilter, items, limit]);

  return (
    <Container className="section-space">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-6">
        <Reveal>
          <SectionLabel>Projects</SectionLabel>
          <h2 className="text-section mt-4 max-w-2xl text-charcoal">{title}</h2>
          {description ? (
            <p className="mt-4 max-w-2xl text-body text-steel-dark">
              {description}
            </p>
          ) : null}
        </Reveal>

        {showFilters ? (
          <Reveal delay={80}>
            <ProjectCategoryFilters
              activeFilter={activeFilter}
              onChange={setActiveFilter}
            />
          </Reveal>
        ) : null}
      </div>

      <div className="mt-10 grid auto-rows-auto grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </Container>
  );
}
