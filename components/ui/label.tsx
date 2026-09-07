import * as React from "react";

import { cn } from "@/lib/utils";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn(
        "label-mono mb-2 block text-steel-dark select-none",
        className
      )}
      {...props}
    />
  );
}

export { Label };
