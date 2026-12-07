import Link from "next/link";

import { Container } from "@/components/site/Container";
import { GsapReveal } from "@/components/site/GsapReveal";
import { Button } from "@/components/ui/button";

export function ContactCta() {
  return (
    <section className="bg-white">
      <Container className="section-space-lg">
        <GsapReveal className="max-w-5xl">
          <h2 className="text-section text-charcoal">
            Planning a project?{" "}
            <em className="font-serif font-medium italic">Tell us about it.</em>
          </h2>
          <p className="mt-6 max-w-xl text-body text-steel-dark md:mt-8">
            Share the location, scope, and timeline through the enquiry form.
            We will review the details and get back to you about the next step.
          </p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row md:mt-10">
            <Button render={<Link href="/contact" />} size="lg">
              Start a project
            </Button>
            <Button
              render={<Link href="/projects" />}
              variant="darkOutline"
              size="lg"
            >
              View projects
            </Button>
          </div>
        </GsapReveal>
      </Container>
    </section>
  );
}
