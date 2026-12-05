import * as React from "react";

import { Input as InputPrimitive } from "@base-ui/react/input";
import { type VariantProps, cva } from "class-variance-authority";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const inputVariants = cva(
  "min-w-0 rounded-lg border border-neutral-200 bg-white text-neutral-900 transition-colors outline-none hover:border-neutral-300 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-neutral-900 placeholder:text-neutral-400 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:file:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25",
  {
    variants: {
      size: {
        sm: "h-7 px-2 py-0.5 text-xs",
        md: "h-8 px-2.5 py-1 text-sm",
        lg: "h-9 px-3 py-1.5 text-sm",
      },
    },
  },
);

export type InputProps = Omit<
  React.ComponentPropsWithoutRef<typeof InputPrimitive>,
  "size"
> &
  Omit<VariantProps<typeof inputVariants>, "size"> & {
    size?: Size;
  };

const Input = React.forwardRef<
  React.ComponentRef<typeof InputPrimitive>,
  InputProps
>(function Input({ className, size = "md", ...props }, ref) {
  return (
    <InputPrimitive
      ref={ref}
      data-slot="input"
      data-size={size}
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
