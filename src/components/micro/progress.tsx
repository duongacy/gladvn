"use client";

import * as React from "react";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";

import { type Color, type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const ProgressContext = React.createContext<{ size: Size; color: Color }>({
  size: "md",
  color: "primary",
});

export type ProgressProps = ProgressPrimitive.Root.Props & {
  size?: Size;
  color?: Color;
};

function getProgressIndicatorColorClass(color: Color): string {
  switch (color) {
    case "primary":
      return "bg-primary-600 dark:bg-primary-500";
    case "secondary":
      return "bg-secondary-600 dark:bg-secondary-500";
    case "destructive":
      return "bg-destructive-600 dark:bg-destructive-500";
    case "success":
      return "bg-success-600 dark:bg-success-500";
    case "warning":
      return "bg-warning-600 dark:bg-warning-500";
    case "info":
      return "bg-info-600 dark:bg-info-500";
    case "tertiary":
      return "bg-tertiary-600 dark:bg-tertiary-500";
    case "muted":
      return "bg-neutral-400 dark:bg-neutral-500";
    case "accent":
      return "bg-neutral-700 dark:bg-neutral-300";
  }
}

function Progress({
  className,
  children,
  size = "md",
  color = "primary",
  ...props
}: ProgressProps) {
  const contextValue = React.useMemo(() => ({ size, color }), [size, color]);

  return (
    <ProgressContext.Provider value={contextValue}>
      <ProgressPrimitive.Root
        data-slot="progress"
        className={cn("flex flex-wrap gap-x-3 gap-y-1.5", className)}
        {...props}
      >
        {children}
      </ProgressPrimitive.Root>
    </ProgressContext.Provider>
  );
}

function ProgressTrack({ className, ...props }: ProgressPrimitive.Track.Props) {
  const { size } = React.useContext(ProgressContext);

  return (
    <ProgressPrimitive.Track
      className={cn(
        "relative flex items-center overflow-x-hidden rounded-full bg-neutral-200 dark:bg-neutral-800",
        {
          "h-1": size === "sm",
          "h-1.5": size === "md",
          "h-2": size === "lg",
        },
        className,
      )}
      data-slot="progress-track"
      {...props}
    />
  );
}

function ProgressIndicator({
  className,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  const { color } = React.useContext(ProgressContext);

  return (
    <ProgressPrimitive.Indicator
      data-slot="progress-indicator"
      className={cn(
        "h-full transition-all",
        getProgressIndicatorColorClass(color),
        className,
      )}
      {...props}
    />
  );
}

function ProgressLabel({ className, ...props }: ProgressPrimitive.Label.Props) {
  const { size } = React.useContext(ProgressContext);
  return (
    <ProgressPrimitive.Label
      className={cn(
        "font-medium text-neutral-900 dark:text-neutral-100",
        {
          "text-xs": size === "sm",
          "text-sm": size === "md",
          "text-base": size === "lg",
        },
        className,
      )}
      data-slot="progress-label"
      {...props}
    />
  );
}

function ProgressValue({ className, ...props }: ProgressPrimitive.Value.Props) {
  const { size } = React.useContext(ProgressContext);
  return (
    <ProgressPrimitive.Value
      className={cn(
        "ml-auto text-neutral-500 tabular-nums dark:text-neutral-400",
        {
          "text-xs": size === "sm",
          "text-sm": size === "md",
          "text-base": size === "lg",
        },
        className,
      )}
      data-slot="progress-value"
      {...props}
    />
  );
}

export {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
};
