import * as React from "react";

import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-lg border border-transparent bg-clip-border text-sm font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 disabled:pointer-events-none disabled:opacity-50 pointer-coarse:min-h-11 [:where(&_svg)]:pointer-events-none [:where(&_svg)]:shrink-0",
  {
    variants: {
      variant: {
        solid: "border-transparent",
        outline: "bg-transparent",
        ghost: "border-transparent bg-transparent",
        soft: "border-transparent",
        link: "border-transparent bg-transparent underline-offset-4 hover:underline",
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

      size: {
        sm: "h-7 gap-1 px-3 text-xs [:where(&_svg)]:size-3.5",
        md: "h-8 gap-1.5 px-3.5 [:where(&_svg)]:size-4",
        lg: "h-9 gap-2 px-4 [:where(&_svg)]:size-5",
      },

      iconOnly: {
        true: "aspect-square px-0 pointer-coarse:min-w-11",
      },
    },

    compoundVariants: [
      {
        variant: "solid",
        color: "primary",
        className:
          "bg-primary-600 text-white hover:bg-primary-700 dark:bg-primary-600 dark:text-white dark:hover:bg-primary-500",
      },
      {
        variant: "solid",
        color: "secondary",
        className:
          "bg-secondary-600 text-white hover:bg-secondary-700 dark:bg-secondary-600 dark:text-white dark:hover:bg-secondary-500",
      },
      {
        variant: "solid",
        color: "destructive",
        className:
          "bg-destructive-600 text-white hover:bg-destructive-700 dark:bg-destructive-600 dark:text-white dark:hover:bg-destructive-500",
      },
      {
        variant: "solid",
        color: "warning",
        className:
          "bg-warning-600 text-white hover:bg-warning-700 dark:bg-warning-500 dark:text-neutral-950 dark:hover:bg-warning-400",
      },
      {
        variant: "solid",
        color: "success",
        className:
          "bg-success-600 text-white hover:bg-success-700 dark:bg-success-600 dark:text-white dark:hover:bg-success-500",
      },
      {
        variant: "solid",
        color: "info",
        className:
          "bg-info-600 text-white hover:bg-info-700 dark:bg-info-600 dark:text-white dark:hover:bg-info-500",
      },
      {
        variant: "solid",
        color: "tertiary",
        className:
          "bg-tertiary-600 text-white hover:bg-tertiary-700 dark:bg-tertiary-600 dark:text-white dark:hover:bg-tertiary-500",
      },
      {
        variant: "solid",
        color: "muted",
        className:
          "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700",
      },
      {
        variant: "solid",
        color: "accent",
        className:
          "bg-neutral-200 text-neutral-900 hover:bg-neutral-300 dark:bg-neutral-700 dark:text-neutral-100 dark:hover:bg-neutral-600",
      },

      {
        variant: "outline",
        color: "primary",
        className:
          "border-primary-300 text-primary-700 hover:border-primary-400 hover:bg-primary-50 dark:border-primary-700 dark:text-primary-300 dark:hover:border-primary-600 dark:hover:bg-primary-950/50",
      },
      {
        variant: "outline",
        color: "secondary",
        className:
          "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800",
      },
      {
        variant: "outline",
        color: "destructive",
        className:
          "border-destructive-300 text-destructive-700 hover:border-destructive-400 hover:bg-destructive-50 dark:border-destructive-700 dark:text-destructive-300 dark:hover:border-destructive-600 dark:hover:bg-destructive-950/50",
      },
      {
        variant: "outline",
        color: "warning",
        className:
          "border-warning-300 text-warning-700 hover:border-warning-400 hover:bg-warning-50 dark:border-warning-700 dark:text-warning-300 dark:hover:border-warning-600 dark:hover:bg-warning-950/50",
      },
      {
        variant: "outline",
        color: "success",
        className:
          "border-success-300 text-success-700 hover:border-success-400 hover:bg-success-50 dark:border-success-700 dark:text-success-300 dark:hover:border-success-600 dark:hover:bg-success-950/50",
      },
      {
        variant: "outline",
        color: "info",
        className:
          "border-info-300 text-info-700 hover:border-info-400 hover:bg-info-50 dark:border-info-700 dark:text-info-300 dark:hover:border-info-600 dark:hover:bg-info-950/50",
      },
      {
        variant: "outline",
        color: "tertiary",
        className:
          "border-tertiary-300 text-tertiary-700 hover:border-tertiary-400 hover:bg-tertiary-50 dark:border-tertiary-700 dark:text-tertiary-300 dark:hover:border-tertiary-600 dark:hover:bg-tertiary-950/50",
      },
      {
        variant: "outline",
        color: "muted",
        className:
          "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-neutral-700 dark:hover:bg-neutral-800/70",
      },
      {
        variant: "outline",
        color: "accent",
        className:
          "border-neutral-300 text-neutral-800 hover:border-neutral-400 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800",
      },

      {
        variant: "soft",
        color: "primary",
        className:
          "bg-primary-50 text-primary-700 hover:bg-primary-100 dark:bg-primary-950/60 dark:text-primary-300 dark:hover:bg-primary-900/60",
      },
      {
        variant: "soft",
        color: "secondary",
        className:
          "bg-neutral-100 text-neutral-700 hover:bg-neutral-200/80 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700",
      },
      {
        variant: "soft",
        color: "destructive",
        className:
          "bg-destructive-50 text-destructive-700 hover:bg-destructive-100 dark:bg-destructive-950/60 dark:text-destructive-300 dark:hover:bg-destructive-900/60",
      },
      {
        variant: "soft",
        color: "warning",
        className:
          "bg-warning-50 text-warning-700 hover:bg-warning-100 dark:bg-warning-950/60 dark:text-warning-300 dark:hover:bg-warning-900/60",
      },
      {
        variant: "soft",
        color: "success",
        className:
          "bg-success-50 text-success-700 hover:bg-success-100 dark:bg-success-950/60 dark:text-success-300 dark:hover:bg-success-900/60",
      },
      {
        variant: "soft",
        color: "info",
        className:
          "bg-info-50 text-info-700 hover:bg-info-100 dark:bg-info-950/60 dark:text-info-300 dark:hover:bg-info-900/60",
      },
      {
        variant: "soft",
        color: "tertiary",
        className:
          "bg-tertiary-50 text-tertiary-700 hover:bg-tertiary-100 dark:bg-tertiary-950/60 dark:text-tertiary-300 dark:hover:bg-tertiary-900/60",
      },
      {
        variant: "soft",
        color: "muted",
        className:
          "bg-neutral-100/80 text-neutral-600 hover:bg-neutral-200/70 dark:bg-neutral-800/70 dark:text-neutral-400 dark:hover:bg-neutral-800",
      },
      {
        variant: "soft",
        color: "accent",
        className:
          "bg-neutral-100 text-neutral-800 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700",
      },

      {
        variant: "ghost",
        color: "primary",
        className:
          "text-primary-600 hover:bg-primary-50 dark:text-primary-400 dark:hover:bg-primary-950/50",
      },
      {
        variant: "ghost",
        color: "secondary",
        className:
          "text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-800",
      },
      {
        variant: "ghost",
        color: "destructive",
        className:
          "text-destructive-600 hover:bg-destructive-50 dark:text-destructive-400 dark:hover:bg-destructive-950/50",
      },
      {
        variant: "ghost",
        color: "warning",
        className:
          "text-warning-600 hover:bg-warning-50 dark:text-warning-400 dark:hover:bg-warning-950/50",
      },
      {
        variant: "ghost",
        color: "success",
        className:
          "text-success-600 hover:bg-success-50 dark:text-success-400 dark:hover:bg-success-950/50",
      },
      {
        variant: "ghost",
        color: "info",
        className:
          "text-info-600 hover:bg-info-50 dark:text-info-400 dark:hover:bg-info-950/50",
      },
      {
        variant: "ghost",
        color: "tertiary",
        className:
          "text-tertiary-600 hover:bg-tertiary-50 dark:text-tertiary-400 dark:hover:bg-tertiary-950/50",
      },
      {
        variant: "ghost",
        color: "muted",
        className:
          "text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800",
      },
      {
        variant: "ghost",
        color: "accent",
        className:
          "text-neutral-800 hover:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800",
      },

      {
        variant: "link",
        color: "primary",
        className: "text-primary-600 dark:text-primary-400",
      },
      {
        variant: "link",
        color: "secondary",
        className: "text-neutral-700 dark:text-neutral-300",
      },
      {
        variant: "link",
        color: "destructive",
        className: "text-destructive-600 dark:text-destructive-400",
      },
      {
        variant: "link",
        color: "warning",
        className: "text-warning-600 dark:text-warning-400",
      },
      {
        variant: "link",
        color: "success",
        className: "text-success-600 dark:text-success-400",
      },
      {
        variant: "link",
        color: "info",
        className: "text-info-600 dark:text-info-400",
      },
      {
        variant: "link",
        color: "tertiary",
        className: "text-tertiary-600 dark:text-tertiary-400",
      },
      {
        variant: "link",
        color: "muted",
        className: "text-neutral-600 dark:text-neutral-400",
      },
      {
        variant: "link",
        color: "accent",
        className: "text-neutral-800 dark:text-neutral-200",
      },

      {
        color: "primary",
        className:
          "focus-visible:border-primary-600 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
      },
      {
        color: "secondary",
        className:
          "focus-visible:border-primary-600 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
      },
      {
        color: "destructive",
        className:
          "focus-visible:border-destructive-600 focus-visible:ring-destructive-500/20 dark:focus-visible:border-destructive-400 dark:focus-visible:ring-destructive-400/25",
      },
      {
        color: "warning",
        className:
          "focus-visible:border-warning-600 focus-visible:ring-warning-500/20 dark:focus-visible:border-warning-400 dark:focus-visible:ring-warning-400/25",
      },
      {
        color: "success",
        className:
          "focus-visible:border-success-600 focus-visible:ring-success-500/20 dark:focus-visible:border-success-400 dark:focus-visible:ring-success-400/25",
      },
      {
        color: "info",
        className:
          "focus-visible:border-info-600 focus-visible:ring-info-500/20 dark:focus-visible:border-info-400 dark:focus-visible:ring-info-400/25",
      },
      {
        color: "tertiary",
        className:
          "focus-visible:border-tertiary-600 focus-visible:ring-tertiary-500/20 dark:focus-visible:border-tertiary-400 dark:focus-visible:ring-tertiary-400/25",
      },
      {
        color: "muted",
        className:
          "focus-visible:border-primary-600 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
      },
      {
        color: "accent",
        className:
          "focus-visible:border-primary-600 focus-visible:ring-primary-500/20 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
      },
    ],
  },
);

export type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    iconOnly?: boolean;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "solid",
      color = "primary",
      size = "md",
      iconOnly,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <ButtonPrimitive
        ref={ref}
        data-slot="button"
        data-color={color}
        data-variant={variant}
        className={cn(
          buttonVariants({ variant, color, size, iconOnly }),
          className,
        )}
        {...props}
      >
        {children}
      </ButtonPrimitive>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
