import * as React from "react";

import { type VariantProps, cva } from "class-variance-authority";
import { Loader2Icon } from "lucide-react";

import { cn } from "../../lib/utils";

const spinnerVariants = cva(
  "animate-spin text-current motion-reduce:animate-none",
  {
    variants: {
      size: {
        sm: "size-3.5",
        md: "size-4",
        lg: "size-5",
      },
    },
  },
);

export type SpinnerProps = React.ComponentProps<"svg"> &
  VariantProps<typeof spinnerVariants>;

function Spinner({ className, size = "md", ...props }: SpinnerProps) {
  return (
    <Loader2Icon
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn(spinnerVariants({ size }), className)}
      {...props}
    />
  );
}

export { Spinner };
