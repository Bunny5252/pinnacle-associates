import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";

type PageHeroProps = {
  label: string;
  title: string;
  description?: string;
};

export function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="page-offset overflow-x-clip border-b border-white/10 bg-[#151717] text-white">
      <Container className="pt-16 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-32">
        <Reveal>
          <SectionLabel className="text-white/55">{label}</SectionLabel>
          <h1 className="text-section mt-5 max-w-4xl text-balance text-white">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-xl break-words text-pretty text-base leading-relaxed text-white/60 md:mt-6 md:text-lg">
              {description}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
