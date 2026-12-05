"use client";

import * as React from "react";

import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const labelVariants = cva(
  "flex items-center gap-2 leading-none font-medium text-neutral-900 select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50 group-data-[invalid=true]:text-destructive-600 dark:text-neutral-100 dark:group-data-[invalid=true]:text-destructive-400",
  {
    variants: {
      size: {
        sm: "text-xs",
        md: "text-sm",
        lg: "text-sm",
      },
    },
  },
);

const Label = React.forwardRef<
  HTMLLabelElement,
  React.ComponentProps<"label"> & VariantProps<typeof labelVariants>
>(({ className, size = "md", ...props }, ref) => {
  return (
    <label
      ref={ref}
      data-slot="label"
      className={cn(labelVariants({ size }), className)}
      {...props}
    />
  );
});
Label.displayName = "Label";

export { Label, labelVariants };
