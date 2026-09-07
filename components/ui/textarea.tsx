import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "min-h-28 w-full rounded-none border-0 border-b border-hairline bg-transparent px-0 py-2 text-base font-medium tracking-[-0.01em] text-charcoal transition-colors outline-none placeholder:text-steel-dark/70 focus-visible:border-charcoal focus-visible:ring-0 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
