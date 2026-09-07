import { cn } from "@/lib/utils";

type SectionLabelProps = {
  children: React.ReactNode;
  className?: string;
  accent?: boolean;
};

export function SectionLabel({
  children,
  className,
  accent = false,
}: SectionLabelProps) {
  return (
    <p
      className={cn(
        "label-mono",
        accent ? "text-charcoal" : "text-steel-dark",
        className
      )}
    >
      {children}
    </p>
  );
}
