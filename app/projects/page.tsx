import { ProjectsHorizontalList } from "@/components/projects/ProjectsHorizontalList";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Construction Projects across Gujarat",
  "Residential, commercial, infrastructure, and interior projects delivered by Pinnacle Associates across Gujarat.",
  "/projects"
);

export default function ProjectsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
      <ProjectsHorizontalList />
    </>
  );
}
