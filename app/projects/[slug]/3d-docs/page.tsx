import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectRenderBookPage } from "@/components/projects/ProjectRenderBookPage";
import { getProjectBySlug } from "@/lib/data/projects";
import { getRenderBook, renderBooks } from "@/lib/data/render-books";
import { siteConfig } from "@/lib/site";

type RenderDocsPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return Object.keys(renderBooks).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: RenderDocsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const book = getRenderBook(slug);

  if (!project || !book) {
    return { title: "3D documentation not found" };
  }

  const title = `3D documentation | ${project.title}`;
  const description = `Flip through 3D interior renders for ${project.title} in ${project.location}.`;
  const canonical = `${siteConfig.url}/projects/${slug}/3d-docs`;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: false, follow: true },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: canonical,
      images: [{ url: project.coverImage }],
    },
  };
}

export default async function Project3dDocsPage({ params }: RenderDocsPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const book = getRenderBook(slug);

  if (!project || !book) {
    notFound();
  }

  return (
    <ProjectRenderBookPage
      slug={project.slug}
      title={project.title}
      location={project.location}
      pdfHref={project.pdfRender}
    />
  );
}
