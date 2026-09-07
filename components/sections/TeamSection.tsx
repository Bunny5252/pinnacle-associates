"use client";

import Image from "next/image";

import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { SectionLabel } from "@/components/site/SectionLabel";
import { activePartners, type TeamMember } from "@/lib/data/team";
import { cn } from "@/lib/utils";

function PartnerCard({ partner }: { partner: TeamMember }) {
  if (!partner.image) return null;

  const content = (
    <>
      <div className="relative aspect-[4/5] overflow-hidden bg-charcoal">
        <Image
          src={partner.image}
          alt={partner.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={cn(
            "object-cover grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            "scale-105 motion-reduce:scale-100 group-hover:scale-100 group-focus-within:scale-100",
            "group-hover:grayscale-0 group-focus-within:grayscale-0"
          )}
          style={{ objectPosition: partner.imagePosition ?? "center center" }}
        />
      </div>
      <div className="mt-4 flex flex-col gap-1">
        <span className="text-lg font-medium tracking-[-0.02em] text-charcoal">
          {partner.name}
        </span>
        <span className="text-sm text-steel-dark">{partner.role}</span>
        {partner.qualification ? (
          <span className="text-sm text-steel">{partner.qualification}</span>
        ) : null}
        {partner.phone ? (
          <span className="mt-1 text-sm text-charcoal group-hover:underline">
            {partner.phone}
          </span>
        ) : null}
      </div>
    </>
  );

  if (partner.phoneHref) {
    return (
      <a
        href={partner.phoneHref}
        className="group block outline-none focus-visible:ring-2 focus-visible:ring-charcoal/30 focus-visible:ring-offset-2"
        aria-label={`Call ${partner.name} at ${partner.phone}`}
      >
        {content}
      </a>
    );
  }

  return <article className="group">{content}</article>;
}

function PartnerGrid({ members }: { members: TeamMember[] }) {
  const withImages = members.filter((partner) => Boolean(partner.image));
  if (withImages.length === 0) return null;

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
      {withImages.map((partner) => (
        <PartnerCard key={partner.id} partner={partner} />
      ))}
    </div>
  );
}

export function TeamSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <Container className="py-12 md:py-16">
        <Reveal>
          <SectionLabel>Leadership</SectionLabel>
          <h2 className="text-section mt-5 max-w-2xl text-charcoal">
            Partners on every site.
          </h2>
          <p className="mt-4 max-w-2xl text-body text-steel-dark">
            Civil engineers who stay accountable from foundation to handover —
            reachable directly when decisions matter.
          </p>
        </Reveal>

        <Reveal className="mt-10 md:mt-12" delay={60}>
          <PartnerGrid members={activePartners} />
        </Reveal>
      </Container>
    </section>
  );
}
