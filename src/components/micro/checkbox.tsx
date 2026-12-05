"use client";

import * as React from "react";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const CheckboxContext = React.createContext(false);

function useCheckboxContext(componentName: string) {
  const isInsideCheckbox = React.useContext(CheckboxContext);
  if (!isInsideCheckbox && process.env.NODE_ENV !== "production") {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <Checkbox>.`,
    );
  }
}

const Checkbox = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Root>,
  React.ComponentProps<typeof CheckboxPrimitive.Root> & {
    size?: Size;
  }
>(function Checkbox({ className, size = "md", children, ...props }, ref) {
  return (
    <CheckboxPrimitive.Root
      ref={ref}
      data-slot="checkbox"
      data-size={size}
      className={cn(
        "group/checkbox peer relative flex shrink-0 items-center justify-center rounded-sm border border-neutral-300 bg-white transition-colors outline-none hover:border-neutral-400 dark:border-neutral-700 dark:bg-neutral-900 dark:hover:border-neutral-600",
        "after:absolute after:content-['']",
        "focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 aria-invalid:data-checked:border-destructive-600 aria-invalid:data-checked:bg-destructive-600 aria-invalid:data-checked:text-white dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25 dark:aria-invalid:data-checked:border-destructive-500 dark:aria-invalid:data-checked:bg-destructive-500 dark:aria-invalid:data-checked:text-white",
        "data-checked:border-primary-600 data-checked:bg-primary-600 data-checked:text-white dark:data-checked:border-primary-500 dark:data-checked:bg-primary-500 dark:data-checked:text-white",
        "[:where(&[data-size=sm])]:size-3.5",
        "[:where(&[data-size=sm])]:after:-inset-x-2.5",
        "[:where(&[data-size=sm])]:after:-inset-y-2.5",
        "[:where(&[data-size=md])]:size-4",
        "[:where(&[data-size=md])]:after:-inset-x-3",
        "[:where(&[data-size=md])]:after:-inset-y-2",
        "[:where(&[data-size=lg])]:size-5",
        "[:where(&[data-size=lg])]:after:-inset-x-4",
        "[:where(&[data-size=lg])]:after:-inset-y-3",
        className,
      )}
      {...props}
    >
      <CheckboxContext value={true}>{children}</CheckboxContext>
    </CheckboxPrimitive.Root>
  );
});
Checkbox.displayName = "Checkbox";

const CheckboxIndicator = React.forwardRef<
  React.ComponentRef<typeof CheckboxPrimitive.Indicator>,
  React.ComponentProps<typeof CheckboxPrimitive.Indicator>
>(function CheckboxIndicator({ className, ...props }, ref) {
  useCheckboxContext("CheckboxIndicator");

  return (
    <CheckboxPrimitive.Indicator
      ref={ref}
      data-slot="checkbox-indicator"
      className={cn(
        "grid place-content-center text-current transition-none",
        "[:where([data-slot=checkbox][data-size=sm]_&>svg)]:size-3",
        "[:where([data-slot=checkbox][data-size=md]_&>svg)]:size-3.5",
        "[:where([data-slot=checkbox][data-size=lg]_&>svg)]:size-4",
        className,
      )}
      {...props}
    />
  );
});
CheckboxIndicator.displayName = "CheckboxIndicator";

export { Checkbox, CheckboxIndicator };
