import { ProjectsHorizontalList } from "@/components/projects/ProjectsHorizontalList";
import { BreadcrumbJsonLd } from "@/components/site/JsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata(
  "Projects across Gujarat | Pinnacle Associates",
  "Homes, towers, halls, industrial sheds, and interiors delivered by Pinnacle Associates across Gujarat.",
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
