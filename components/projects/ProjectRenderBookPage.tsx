"use client";

import Link from "next/link";

import { Container } from "@/components/site/Container";
import { ThreeDBookTestimonial } from "@/components/ui/3d-book-testimonial";
import { getRenderBook } from "@/lib/data/render-books";

type ProjectRenderBookPageProps = {
  slug: string;
  title: string;
  location: string;
  pdfHref?: string;
};

export function ProjectRenderBookPage({
  slug,
  title,
  location,
  pdfHref,
}: ProjectRenderBookPageProps) {
  const book = getRenderBook(slug);
  if (!book || book.pages.length === 0) return null;

  return (
    <div className="min-h-[calc(100vh-5rem)] overflow-x-clip bg-[#f1f1f1]">
      <Container className="overflow-x-clip py-10 md:py-14">
        <Link
          href={`/projects/${slug}`}
          className="label-mono inline-flex min-h-11 items-center text-sm text-steel-dark hover:text-charcoal"
        >
          ← {title}
        </Link>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="label-mono text-xs text-steel-dark">3D documentation</p>
            <h1 className="text-section mt-2 text-charcoal">{title}</h1>
            <p className="mt-2 text-sm text-steel-dark">{location}</p>
          </div>
          {pdfHref ? (
            <a
              href={pdfHref}
              target="_blank"
              rel="noreferrer"
              download
              className="label-mono inline-flex min-h-11 items-center text-sm text-steel-dark hover:text-charcoal hover:underline"
            >
              Download PDF
            </a>
          ) : null}
        </div>

        <div className="mt-10 flex min-h-[50vh] max-w-full items-center justify-center overflow-x-clip md:mt-14">
          <ThreeDBookTestimonial
            title={title}
            location={location}
            pages={book.pages}
            variant="full"
          />
        </div>
      </Container>
    </div>
  );
}
