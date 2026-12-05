"use client";

import * as React from "react";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import { cva } from "class-variance-authority";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const sliderVariants = cva(
  "peer group/slider data-[orientation=vertical]:h-full",
);

const trackVariants = cva(
  "relative grow overflow-hidden rounded-full bg-neutral-200 select-none dark:bg-neutral-800 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full",
  {
    variants: {
      size: {
        sm: "data-[orientation=horizontal]:h-1 data-[orientation=vertical]:w-1",
        md: "data-[orientation=horizontal]:h-1.5 data-[orientation=vertical]:w-1.5",
        lg: "data-[orientation=horizontal]:h-2 data-[orientation=vertical]:w-2",
      },
    },
  },
);

const thumbVariants = cva(
  "relative block shrink-0 rounded-full border border-primary-600 bg-white transition-colors select-none outline-none after:absolute after:-inset-2 focus-visible:ring-3 focus-visible:ring-primary-500/20 has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primary-500/20 has-[:focus-visible]:outline-none disabled:pointer-events-none dark:border-primary-400 dark:bg-neutral-950 dark:focus-visible:ring-primary-400/25 dark:has-[:focus-visible]:ring-primary-400/25 group-aria-invalid/slider:border-destructive-600 group-aria-invalid/slider:focus-visible:border-destructive-600 group-aria-invalid/slider:has-[:focus-visible]:border-destructive-600 group-aria-invalid/slider:focus-visible:ring-destructive-500/20 group-aria-invalid/slider:has-[:focus-visible]:ring-destructive-500/20 dark:group-aria-invalid/slider:border-destructive-400 dark:group-aria-invalid/slider:focus-visible:ring-destructive-400/25 dark:group-aria-invalid/slider:has-[:focus-visible]:ring-destructive-400/25",
  {
    variants: {
      size: {
        sm: "size-3",
        md: "size-4",
        lg: "size-5",
      },
    },
  },
);

const SliderContext = React.createContext<{ size: Size }>({
  size: "md",
});

const Slider = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> & { size?: Size }
>(function Slider({ className, size = "md", ...props }, ref) {
  return (
    <SliderContext.Provider value={{ size }}>
      <SliderPrimitive.Root
        ref={ref}
        className={cn(sliderVariants(), className)}
        data-slot="slider"
        thumbAlignment="edge"
        {...props}
      />
    </SliderContext.Provider>
  );
});
Slider.displayName = "Slider";

const SliderControl = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Control>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Control>
>(function SliderControl({ className, ...props }, ref) {
  return (
    <SliderPrimitive.Control
      ref={ref}
      data-slot="slider-control"
      className={cn(
        "relative flex w-full touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-40 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    />
  );
});
SliderControl.displayName = "SliderControl";

const SliderTrack = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Track>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Track>
>(function SliderTrack({ className, ...props }, ref) {
  const { size } = React.useContext(SliderContext);
  return (
    <SliderPrimitive.Track
      ref={ref}
      data-slot="slider-track"
      className={cn(trackVariants({ size }), className)}
      {...props}
    />
  );
});
SliderTrack.displayName = "SliderTrack";

const SliderIndicator = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Indicator>
>(function SliderIndicator({ className, ...props }, ref) {
  return (
    <SliderPrimitive.Indicator
      ref={ref}
      data-slot="slider-indicator"
      className={cn(
        "bg-primary-600 select-none dark:bg-primary-500 group-aria-invalid/slider:bg-destructive-600 dark:group-aria-invalid/slider:bg-destructive-500 data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
        className,
      )}
      {...props}
    />
  );
});
SliderIndicator.displayName = "SliderIndicator";

const SliderThumb = React.forwardRef<
  React.ComponentRef<typeof SliderPrimitive.Thumb>,
  React.ComponentPropsWithoutRef<typeof SliderPrimitive.Thumb>
>(function SliderThumb({ className, ...props }, ref) {
  const { size } = React.useContext(SliderContext);
  return (
    <SliderPrimitive.Thumb
      ref={ref}
      data-slot="slider-thumb"
      className={cn(thumbVariants({ size }), className)}
      {...props}
    />
  );
});
SliderThumb.displayName = "SliderThumb";

export { Slider, SliderControl, SliderIndicator, SliderThumb, SliderTrack };
