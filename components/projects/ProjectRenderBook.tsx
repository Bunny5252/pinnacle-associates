import Link from "next/link";

import { getRenderBook } from "@/lib/data/render-books";

type ProjectRenderBookProps = {
  slug: string;
  title: string;
};

/** Teaser on the project page — opens the full flip-book at /3d-docs. */
export function ProjectRenderBook({ slug, title }: ProjectRenderBookProps) {
  const book = getRenderBook(slug);
  if (!book || book.pages.length === 0) return null;

  return (
    <div className="mt-10 border border-hairline bg-concrete-warm p-6 md:mt-12 md:p-8">
      <h2 className="text-display-md text-charcoal">3D documentation</h2>
      <p className="mt-3 max-w-xl text-sm text-steel-dark">
        Flip through the interior render set for {title} — cover, room index,
        and full-page views.
      </p>
      <Link
        href={`/projects/${slug}/3d-docs`}
        className="label-mono mt-6 inline-flex min-h-11 items-center border border-charcoal bg-charcoal px-5 text-xs text-white transition-colors hover:bg-transparent hover:text-charcoal"
      >
        Open 3D documentation →
      </Link>
    </div>
  );
}
