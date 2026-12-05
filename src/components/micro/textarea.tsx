import * as React from "react";

import { type VariantProps, cva } from "class-variance-authority";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const textareaVariants = cva(
  "flex field-sizing-content min-h-16 min-w-0 rounded-lg border border-neutral-200 bg-white text-sm text-neutral-900 transition-colors outline-none hover:border-neutral-300 placeholder:text-neutral-400 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:placeholder:text-neutral-500 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25",
  {
    variants: {
      size: {
        sm: "px-2 py-1.5 text-xs",
        md: "px-2.5 py-2",
        lg: "px-3 py-2.5",
      },
    },
  },
);

export type TextareaProps = React.ComponentPropsWithoutRef<"textarea"> &
  Omit<VariantProps<typeof textareaVariants>, "size"> & {
    size?: Size;
  };

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, size = "md", ...props }, ref) {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        data-size={size}
        className={cn(textareaVariants({ size }), className)}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
