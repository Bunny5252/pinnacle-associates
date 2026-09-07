import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/site/Container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col justify-center py-24">
      <p className="label-mono text-steel">404</p>
      <h1 className="text-section mt-4 text-charcoal">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-body text-steel-dark">
        The page you requested does not exist. Return to the homepage to explore
        Pinnacle Associates.
      </p>
      <Button render={<Link href="/" />} variant="secondary" className="mt-8 w-fit">
        Back to homepage
      </Button>
    </Container>
  );
}
