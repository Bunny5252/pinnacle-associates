import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { ProjectShowcase } from "@/components/ui/project-showcase";
import { processImages } from "@/lib/data/editorial";
import { processSteps } from "@/lib/data/process";

export function ProcessSection() {
  const items = processSteps.map((step) => {
    const image = processImages[step.id];
    return {
      title: step.title,
      description: step.description,
      year: step.number,
      link: "/contact",
      image: image.src,
      imageAlt: image.alt,
    };
  });

  return (
    <section id="process" className="bg-[#151717] text-white">
      <Container className="section-space">
        <GsapReveal>
          <SectionLabel className="text-white/45">Process</SectionLabel>
          <h2 className="text-section mt-5 max-w-3xl text-white">
            Four phases. No surprises on site.
          </h2>
        </GsapReveal>

        <GsapReveal className="mt-14" delay={80}>
          <ProjectShowcase items={items} />
        </GsapReveal>
      </Container>
    </section>
  );
}
