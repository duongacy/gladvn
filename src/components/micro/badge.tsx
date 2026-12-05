import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const badgeVariants = cva(
  "group/badge inline-flex h-6 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2.5 py-0.5 text-xs font-medium whitespace-nowrap transition-colors outline-none focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 [:where(&_svg)]:pointer-events-none [:where(&_svg)]:size-3 [:where(&_svg)]:shrink-0",
  {
    variants: {
      variant: {
        solid: "border-transparent",
        outline: "bg-transparent",
        soft: "border-transparent",
      },
      color: {
        primary: "",
        secondary: "",
        destructive: "",
        warning: "",
        success: "",
        info: "",
        tertiary: "",
        muted: "",
        accent: "",
      },
    },
    compoundVariants: [
      {
        variant: "solid",
        color: "primary",
        className:
          "bg-primary-600 text-white dark:bg-primary-600 dark:text-white",
      },
      {
        variant: "solid",
        color: "secondary",
        className:
          "bg-secondary-600 text-white dark:bg-secondary-600 dark:text-white",
      },
      {
        variant: "solid",
        color: "destructive",
        className:
          "bg-destructive-600 text-white dark:bg-destructive-600 dark:text-white",
      },
      {
        variant: "solid",
        color: "warning",
        className:
          "bg-warning-600 text-white dark:bg-warning-500 dark:text-neutral-950",
      },
      {
        variant: "solid",
        color: "success",
        className:
          "bg-success-600 text-white dark:bg-success-600 dark:text-white",
      },
      {
        variant: "solid",
        color: "info",
        className: "bg-info-600 text-white dark:bg-info-600 dark:text-white",
      },
      {
        variant: "solid",
        color: "tertiary",
        className:
          "bg-tertiary-600 text-white dark:bg-tertiary-600 dark:text-white",
      },
      {
        variant: "solid",
        color: "muted",
        className:
          "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200",
      },
      {
        variant: "solid",
        color: "accent",
        className:
          "bg-neutral-200 text-neutral-900 dark:bg-neutral-700 dark:text-neutral-100",
      },

      {
        variant: "outline",
        color: "primary",
        className:
          "border-primary-300 text-primary-700 dark:border-primary-700 dark:text-primary-300",
      },
      {
        variant: "outline",
        color: "secondary",
        className:
          "border-neutral-200 text-neutral-700 dark:border-neutral-700 dark:text-neutral-200",
      },
      {
        variant: "outline",
        color: "destructive",
        className:
          "border-destructive-300 text-destructive-700 dark:border-destructive-700 dark:text-destructive-300",
      },
      {
        variant: "outline",
        color: "warning",
        className:
          "border-warning-300 text-warning-700 dark:border-warning-700 dark:text-warning-300",
      },
      {
        variant: "outline",
        color: "success",
        className:
          "border-success-300 text-success-700 dark:border-success-700 dark:text-success-300",
      },
      {
        variant: "outline",
        color: "info",
        className:
          "border-info-300 text-info-700 dark:border-info-700 dark:text-info-300",
      },
      {
        variant: "outline",
        color: "tertiary",
        className:
          "border-tertiary-300 text-tertiary-700 dark:border-tertiary-700 dark:text-tertiary-300",
      },
      {
        variant: "outline",
        color: "muted",
        className:
          "border-neutral-200 text-neutral-600 dark:border-neutral-800 dark:text-neutral-400",
      },
      {
        variant: "outline",
        color: "accent",
        className:
          "border-neutral-300 text-neutral-800 dark:border-neutral-700 dark:text-neutral-200",
      },

      {
        variant: "soft",
        color: "primary",
        className:
          "bg-primary-50 text-primary-700 dark:bg-primary-950/60 dark:text-primary-300",
      },
      {
        variant: "soft",
        color: "secondary",
        className:
          "bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-200",
      },
      {
        variant: "soft",
        color: "destructive",
        className:
          "bg-destructive-50 text-destructive-700 dark:bg-destructive-950/60 dark:text-destructive-300",
      },
      {
        variant: "soft",
        color: "warning",
        className:
          "bg-warning-50 text-warning-700 dark:bg-warning-950/60 dark:text-warning-300",
      },
      {
        variant: "soft",
        color: "success",
        className:
          "bg-success-50 text-success-700 dark:bg-success-950/60 dark:text-success-300",
      },
      {
        variant: "soft",
        color: "info",
        className:
          "bg-info-50 text-info-700 dark:bg-info-950/60 dark:text-info-300",
      },
      {
        variant: "soft",
        color: "tertiary",
        className:
          "bg-tertiary-50 text-tertiary-700 dark:bg-tertiary-950/60 dark:text-tertiary-300",
      },
      {
        variant: "soft",
        color: "muted",
        className:
          "bg-neutral-100/80 text-neutral-600 dark:bg-neutral-800/70 dark:text-neutral-400",
      },
      {
        variant: "soft",
        color: "accent",
        className:
          "bg-neutral-100 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200",
      },
    ],
  },
);

export type BadgeProps = useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { className, variant = "solid", color = "primary", render, ...props },
    ref,
  ) => {
    return useRender({
      defaultTagName: "span",
      ref,
      props: mergeProps<"span">(
        {
          "data-slot": "badge",
          className: cn(badgeVariants({ variant, color }), className),
        } as React.ComponentProps<"span">,
        props,
      ),
      render,
      state: {
        slot: "badge",
        variant,
        color,
      },
    });
  },
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };
