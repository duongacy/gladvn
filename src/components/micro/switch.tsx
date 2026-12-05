"use client";

import * as React from "react";

import { Switch as SwitchPrimitive } from "@base-ui/react/switch";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const switchVariants = cva(
  "group/switch peer relative inline-flex shrink-0 items-center rounded-full border border-transparent p-px after:absolute after:content-[''] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:ring-primary-400/25 aria-invalid:focus-visible:ring-destructive-500/20 dark:aria-invalid:focus-visible:ring-destructive-400/25 data-checked:bg-primary-600 dark:data-checked:bg-primary-500 data-unchecked:bg-neutral-200 dark:data-unchecked:bg-neutral-700 data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "switch-sm h-4 w-7 after:-inset-x-2.5 after:-inset-y-2.5",
        md: "switch-md h-5 w-9 after:-inset-x-3 after:-inset-y-2",
        lg: "switch-lg h-6 w-11 after:-inset-x-4 after:-inset-y-3",
      },
    },
  },
);

const Switch = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root> &
    VariantProps<typeof switchVariants>
>(function Switch({ className, size = "md", ...props }, ref) {
  return (
    <SwitchPrimitive.Root
      ref={ref}
      data-slot="switch"
      className={cn(switchVariants({ size }), className)}
      {...props}
    />
  );
});
Switch.displayName = "Switch";

const SwitchThumb = React.forwardRef<
  React.ComponentRef<typeof SwitchPrimitive.Thumb>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Thumb>
>(function SwitchThumb({ className, ...props }, ref) {
  return (
    <SwitchPrimitive.Thumb
      ref={ref}
      data-slot="switch-thumb"
      className={cn(
        "pointer-events-none block size-4 rounded-full bg-white ring-1 ring-neutral-950/5 transition-transform dark:bg-white dark:ring-neutral-950/20 data-unchecked:translate-x-0 data-checked:translate-x-4 group-[.switch-sm]/switch:size-3 group-[.switch-sm]/switch:data-checked:translate-x-3 group-[.switch-lg]/switch:size-5 group-[.switch-lg]/switch:data-checked:translate-x-5",
        className,
      )}
      {...props}
    />
  );
});
SwitchThumb.displayName = "SwitchThumb";

export { Switch, SwitchThumb };
