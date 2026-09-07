"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site";
import { cn } from "@/lib/utils";

export function MainNav({
  className,
  tone = "dark",
}: {
  className?: string;
  /** dark = light text on charcoal; light = dark text on sky hero */
  tone?: "dark" | "light";
}) {
  const pathname = usePathname();
  const light = tone === "light";

  return (
    <nav
      className={cn("hidden items-center gap-8 lg:flex", className)}
      aria-label="Primary"
    >
      {navItems.map((item) => {
        const isActive =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "link-underline cursor-pointer text-[0.9375rem] font-medium tracking-[-0.01em] transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              light
                ? isActive
                  ? "text-[#151717]"
                  : "text-[#151717]/70 hover:text-[#151717]"
                : isActive
                  ? "text-white"
                  : "text-white/75 hover:text-white"
            )}
            aria-current={isActive ? "page" : undefined}
          >
            {item.label}
          </Link>
        );
      })}
      <Button
        render={<Link href="/contact" />}
        size="sm"
        className={
          light
            ? "bg-[#151717] text-white hover:bg-[#151717]/90"
            : "border-white/30 bg-white text-[#151717] hover:bg-white/90"
        }
      >
        Get a Quote
      </Button>
    </nav>
  );
}
