import Link from "next/link";

import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectRenderBook } from "@/components/projects/ProjectRenderBook";
import { Container } from "@/components/site/Container";
import { MetaLabel } from "@/components/site/MetaLabel";
import { SitePhoto } from "@/components/site/SitePhoto";
import { Button } from "@/components/ui/button";
import {
  getAdjacentProjects,
  type Project,
} from "@/lib/data/projects";
import { getRenderBook } from "@/lib/data/render-books";

type ProjectDetailProps = {
  project: Project;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const { previous, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <div className="relative">
        <SitePhoto
          src={project.coverImage}
          alt={project.title}
          aspect="21/9"
          scrim={false}
          priority
          className="[&>div]:border-0"
        />
      </div>

      <Container className="section-space">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <p className="label-mono text-steel-dark">{project.category}</p>
            <h1 className="text-section mt-3 text-charcoal">{project.title}</h1>
            <p className="mt-6 max-w-2xl text-body text-steel-dark">
              {project.description ??
                `${project.scope} — delivered for ${project.client} in ${project.location}.`}
            </p>

            <div className="mt-10 md:mt-12">
              <h2 className="text-display-md text-charcoal">Gallery</h2>
              <div className="mt-6">
                <ProjectGallery images={project.gallery} title={project.title} />
              </div>
            </div>

            <ProjectRenderBook slug={project.slug} title={project.title} />
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 border border-hairline bg-concrete-warm p-6">
              <MetaLabel>Project details</MetaLabel>
              <dl className="mt-6 space-y-5 text-sm">
                <div>
                  <dt className="label-mono text-steel-dark">Client</dt>
                  <dd className="mt-1 text-charcoal">{project.client}</dd>
                </div>
                <div>
                  <dt className="label-mono text-steel-dark">Location</dt>
                  <dd className="mt-1 text-charcoal">{project.location}</dd>
                </div>
                <div>
                  <dt className="label-mono text-steel-dark">Year</dt>
                  <dd className="mt-1 text-charcoal">{project.year}</dd>
                </div>
                <div>
                  <dt className="label-mono text-steel-dark">Category</dt>
                  <dd className="mt-1 text-charcoal">{project.category}</dd>
                </div>
                <div>
                  <dt className="label-mono text-steel-dark">Scope</dt>
                  <dd className="mt-1 text-charcoal">{project.scope}</dd>
                </div>
              </dl>

              {getRenderBook(project.slug) ? (
                <Link
                  href={`/projects/${project.slug}/3d-docs`}
                  className="label-mono mt-6 inline-flex min-h-11 items-center text-sm text-charcoal hover:underline"
                >
                  Open 3D documentation →
                </Link>
              ) : null}

              {project.pdfRender ? (
                <a
                  href={project.pdfRender}
                  target="_blank"
                  rel="noreferrer"
                  download
                  className="label-mono mt-3 inline-flex min-h-11 items-center text-sm text-steel-dark hover:text-charcoal hover:underline"
                >
                  Download PDF
                </a>
              ) : null}

              <Button render={<Link href="/contact" />} className="mt-8 w-full">
                Discuss a similar project
              </Button>
            </div>
          </aside>
        </div>

        <nav
          className="mt-16 flex flex-col gap-4 border-t border-hairline pt-8 sm:flex-row sm:justify-between"
          aria-label="Project navigation"
        >
          {previous ? (
            <Link
              href={`/projects/${previous.slug}`}
              className="label-mono cursor-pointer text-sm text-steel-dark hover:text-charcoal"
            >
              ← {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="label-mono cursor-pointer text-right text-sm text-steel-dark hover:text-charcoal"
            >
              {next.title} →
            </Link>
          ) : null}
        </nav>
      </Container>
    </>
  );
}
