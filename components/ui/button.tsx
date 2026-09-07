import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button btn-text-roll inline-flex shrink-0 items-center justify-center rounded-full border text-sm font-medium whitespace-nowrap transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 hover:scale-x-[1.02]",
  {
    variants: {
      variant: {
        default:
          "border-[#151717] bg-[#151717] text-white hover:bg-[#151717]/90",
        outline:
          "border-white/40 bg-transparent text-white hover:border-white hover:bg-white/5",
        secondary:
          "border-[#151717] bg-[#151717] text-white hover:bg-[#151717]/90",
        ghost:
          "border-transparent bg-transparent text-[#151717] hover:bg-[#f1f1f1]",
        link: "rounded-none border-transparent bg-transparent text-[#151717] underline-offset-4 hover:underline hover:scale-x-100",
        darkOutline:
          "border-[rgba(21,23,23,0.3)] bg-transparent text-[#151717] hover:bg-[#f1f1f1]",
      },
      size: {
        default: "h-12 gap-2 px-7",
        sm: "h-10 gap-1.5 px-5 text-[0.8125rem]",
        lg: "h-14 gap-2 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

function Button({
  className,
  variant = "default",
  size = "default",
  render,
  children,
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & { children?: ReactNode }) {
  const rollable =
    typeof children === "string" || typeof children === "number";

  return (
    <ButtonPrimitive
      data-slot="button"
      nativeButton={render ? false : true}
      render={render}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {rollable ? (
        <span className="btn-text-roll-inner">
          <span>{children}</span>
          <span aria-hidden>{children}</span>
        </span>
      ) : (
        children
      )}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
