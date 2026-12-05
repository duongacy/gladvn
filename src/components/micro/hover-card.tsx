"use client";

import * as React from "react";

import { PreviewCard as PreviewCardPrimitive } from "@base-ui/react/preview-card";

import { cn } from "../../lib/utils";
import { ThemeWrapper } from "./theme-provider";

function HoverCard({ ...props }: PreviewCardPrimitive.Root.Props) {
  return <PreviewCardPrimitive.Root data-slot="hover-card" {...props} />;
}

const HoverCardTrigger = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentPropsWithoutRef<typeof PreviewCardPrimitive.Trigger>
>(({ ...props }, ref) => (
  <PreviewCardPrimitive.Trigger
    ref={ref}
    data-slot="hover-card-trigger"
    {...props}
  />
));
HoverCardTrigger.displayName = "HoverCardTrigger";

const HoverCardContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof PreviewCardPrimitive.Popup> &
    Pick<
      React.ComponentPropsWithoutRef<typeof PreviewCardPrimitive.Positioner>,
      "align" | "alignOffset" | "side" | "sideOffset"
    > & {
      container?: React.ComponentProps<
        typeof PreviewCardPrimitive.Portal
      >["container"];
    }
>(
  (
    {
      className,
      side = "bottom",
      sideOffset = 4,
      align = "center",
      alignOffset = 4,
      container,
      ...props
    },
    ref,
  ) => {
    return (
      <PreviewCardPrimitive.Portal container={container}>
        <ThemeWrapper>
          <PreviewCardPrimitive.Positioner
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            className="isolate z-50"
          >
            <PreviewCardPrimitive.Popup
              ref={ref}
              data-slot="hover-card-content"
              className={cn(
                "z-50 w-64 origin-(--transform-origin) rounded-lg bg-white p-2.5 text-sm text-neutral-900 shadow-lg ring-1 ring-neutral-200 duration-100 outline-hidden dark:bg-neutral-900 dark:text-neutral-100 dark:ring-neutral-700/80",
                "data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
                "motion-reduce:animate-none motion-reduce:transition-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                className,
              )}
              {...props}
            />
          </PreviewCardPrimitive.Positioner>
        </ThemeWrapper>
      </PreviewCardPrimitive.Portal>
    );
  },
);
HoverCardContent.displayName = "HoverCardContent";

export { HoverCard, HoverCardContent, HoverCardTrigger };
