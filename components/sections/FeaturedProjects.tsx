"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { ProjectCard } from "@/components/projects/ProjectCard";
import { ProjectCategoryFilters } from "@/components/projects/ProjectCategoryFilters";
import { Container } from "@/components/site/Container";
import { GsapReveal, GsapRevealBatch } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { Button } from "@/components/ui/button";
import {
  getListedProjects,
  type Project,
  type ProjectFilter,
} from "@/lib/data/projects";

/** Fills a 12-col mosaic without row-span holes that leave blank cells. */
const mosaic: Array<{
  className: string;
  aspect: Project["aspect"];
}> = [
  { className: "md:col-span-5", aspect: "4/5" },
  { className: "md:col-span-7", aspect: "16/9" },
  { className: "md:col-span-7", aspect: "16/9" },
  { className: "md:col-span-5", aspect: "4/5" },
  { className: "md:col-span-6", aspect: "16/9" },
  { className: "md:col-span-6", aspect: "16/9" },
];

export function FeaturedProjects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All");

  const items = useMemo(() => {
    const listed = getListedProjects();
    const base =
      activeFilter === "All"
        ? listed
        : listed.filter((project) => project.category === activeFilter);
    return base.slice(0, 6);
  }, [activeFilter]);

  return (
    <section className="bg-ivory">
      <Container className="section-space">
        <GsapReveal className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <SectionLabel>Projects</SectionLabel>
            <h2 className="text-section mt-4 text-charcoal md:mt-5">
              Happy spaces delivered.
            </h2>
          </div>
          <div className="flex max-w-md flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:flex-col lg:items-start lg:gap-6">
            <p className="text-body text-olive">
              Project locations, completion years and photographs from actual site work.
            </p>
            <Button
              render={<Link href="/projects" />}
              variant="default"
              size="lg"
              className="shrink-0 self-start"
            >
              View all projects
            </Button>
          </div>
        </GsapReveal>

        <GsapReveal className="mt-8 sm:mt-10">
          <ProjectCategoryFilters
            activeFilter={activeFilter}
            onChange={setActiveFilter}
          />
        </GsapReveal>

        <GsapRevealBatch
          key={activeFilter}
          className="mt-8 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-3 md:mt-12 md:grid-cols-12 md:gap-4"
        >
          {items.map((project, index) => {
            const single = items.length === 1;
            const slot = mosaic[index] ?? mosaic[mosaic.length - 1]!;
            return (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
                batchReveal
                variant="panel"
                aspect={single ? "16/9" : slot.aspect}
                className={single ? "md:col-span-12" : slot.className}
              />
            );
          })}
        </GsapRevealBatch>
      </Container>
    </section>
  );
}
