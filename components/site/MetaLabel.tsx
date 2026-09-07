import { cn } from "@/lib/utils";

type MetaLabelProps = {
  children: React.ReactNode;
  className?: string;
  light?: boolean;
};

export function MetaLabel({
  children,
  className,
  light = false,
}: MetaLabelProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden className="h-3 w-0.5 shrink-0 bg-charcoal/40" />
      <span
        className={cn(
          "label-mono",
          light ? "text-white/70" : "text-steel-dark"
        )}
      >
        {children}
      </span>
    </span>
  );
}
