"use client";

import * as React from "react";

import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const RadioGroupContext = React.createContext(false);

function useRadioGroupContext(componentName: string) {
  const isInsideRadioGroup = React.useContext(RadioGroupContext);
  if (!isInsideRadioGroup && process.env.NODE_ENV !== "production") {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <RadioGroup>.`,
    );
  }
}

const RadioGroup = React.forwardRef<
  React.ComponentRef<typeof RadioGroupPrimitive>,
  React.ComponentProps<typeof RadioGroupPrimitive> & {
    size?: Size;
  }
>(function RadioGroup({ className, size = "md", children, ...props }, ref) {
  return (
    <RadioGroupPrimitive
      ref={ref}
      data-slot="radio-group"
      data-size={size}
      className={cn("group/radio-group grid gap-2", className)}
      {...props}
    >
      <RadioGroupContext value={true}>{children}</RadioGroupContext>
    </RadioGroupPrimitive>
  );
});
RadioGroup.displayName = "RadioGroup";

const RadioGroupItem = React.forwardRef<
  React.ComponentRef<typeof RadioPrimitive.Root>,
  React.ComponentProps<typeof RadioPrimitive.Root>
>(function RadioGroupItem({ className, children, ...props }, ref) {
  useRadioGroupContext("RadioGroupItem");

  return (
    <RadioPrimitive.Root
      ref={ref}
      data-slot="radio-group-item"
      className={cn(
        "group/radio peer relative flex aspect-square shrink-0 rounded-full border border-neutral-300 bg-white transition-colors outline-none hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-neutral-600",
        "after:absolute after:content-['']",
        "focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25",
        "data-checked:border-primary-600 data-checked:bg-primary-600 data-checked:text-white dark:data-checked:border-primary-500 dark:data-checked:bg-primary-500 dark:data-checked:text-white",
        "[:where([data-slot=radio-group][data-size=sm]_&)]:size-3.5",
        "[:where([data-slot=radio-group][data-size=sm]_&)]:after:-inset-x-2.5",
        "[:where([data-slot=radio-group][data-size=sm]_&)]:after:-inset-y-2.5",
        "[:where([data-slot=radio-group][data-size=md]_&)]:size-4",
        "[:where([data-slot=radio-group][data-size=md]_&)]:after:-inset-x-3",
        "[:where([data-slot=radio-group][data-size=md]_&)]:after:-inset-y-2",
        "[:where([data-slot=radio-group][data-size=lg]_&)]:size-5",
        "[:where([data-slot=radio-group][data-size=lg]_&)]:after:-inset-x-4",
        "[:where([data-slot=radio-group][data-size=lg]_&)]:after:-inset-y-3",
        className,
      )}
      {...props}
    >
      <RadioGroupContext value={true}>{children}</RadioGroupContext>
    </RadioPrimitive.Root>
  );
});
RadioGroupItem.displayName = "RadioGroupItem";

const RadioGroupIndicator = React.forwardRef<
  React.ComponentRef<typeof RadioPrimitive.Indicator>,
  React.ComponentProps<typeof RadioPrimitive.Indicator>
>(function RadioGroupIndicator({ className, children, ...props }, ref) {
  useRadioGroupContext("RadioGroupIndicator");

  return (
    <RadioPrimitive.Indicator
      ref={ref}
      data-slot="radio-group-indicator"
      className={cn(
        "flex items-center justify-center",
        "[:where([data-slot=radio-group][data-size=sm]_&)]:size-3.5",
        "[:where([data-slot=radio-group][data-size=md]_&)]:size-4",
        "[:where([data-slot=radio-group][data-size=lg]_&)]:size-5",
        className,
      )}
      {...props}
    >
      {children ?? (
        <span
          className={cn(
            "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white",
            "[:where([data-slot=radio-group][data-size=sm]_&)]:size-1.5",
            "[:where([data-slot=radio-group][data-size=md]_&)]:size-2",
            "[:where([data-slot=radio-group][data-size=lg]_&)]:size-2.5",
          )}
        />
      )}
    </RadioPrimitive.Indicator>
  );
});
RadioGroupIndicator.displayName = "RadioGroupIndicator";

export { RadioGroup, RadioGroupIndicator, RadioGroupItem };
