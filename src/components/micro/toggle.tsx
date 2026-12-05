"use client";

import * as React from "react";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const toggleVariants = cva(
  "group/toggle inline-flex items-center justify-center rounded-lg border border-transparent bg-transparent text-sm font-medium whitespace-nowrap text-neutral-700 transition-colors outline-none hover:bg-neutral-100 hover:text-neutral-900 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 aria-pressed:bg-neutral-100 aria-pressed:text-neutral-900 data-pressed:bg-neutral-100 data-pressed:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25 dark:aria-pressed:bg-neutral-800 dark:aria-pressed:text-neutral-100 dark:data-pressed:bg-neutral-800 dark:data-pressed:text-neutral-100 [&>svg]:pointer-events-none [&>svg]:shrink-0 [:where(&>svg)]:size-4",
  {
    variants: {
      variant: {
        default: "",
        outline:
          "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 hover:text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
      },
      size: {
        sm: "h-7 min-w-7 gap-1 px-2.5 text-xs [:where(&>svg)]:size-3.5",
        md: "h-8 min-w-8 gap-1.5 px-3 text-sm",
        lg: "h-9 min-w-9 gap-2 px-3.5 text-sm",
      },
    },
  },
);

type ToggleProps = TogglePrimitive.Props & VariantProps<typeof toggleVariants>;

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(function Toggle(
  { className, variant = "default", size = "md", ...props },
  ref,
) {
  return (
    <TogglePrimitive
      ref={ref}
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  );
});
Toggle.displayName = "Toggle";

export { Toggle, toggleVariants };
export type { ToggleProps };
