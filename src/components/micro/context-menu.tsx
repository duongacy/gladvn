"use client";

import * as React from "react";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react";

import { cn } from "../../lib/utils";
import { ThemeWrapper } from "./theme-provider";

type ContextMenuVariant = "destructive";

function ContextMenu({ ...props }: ContextMenuPrimitive.Root.Props) {
  return <ContextMenuPrimitive.Root data-slot="context-menu" {...props} />;
}
ContextMenu.displayName = "ContextMenu";

const ContextMenuTrigger = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Trigger
    ref={ref}
    data-slot="context-menu-trigger"
    className={cn("select-none", className)}
    {...props}
  />
));
ContextMenuTrigger.displayName = "ContextMenuTrigger";

const ContextMenuContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Popup> &
    Pick<
      React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Positioner>,
      "align" | "alignOffset" | "side" | "sideOffset"
    > & {
      container?: React.ComponentProps<
        typeof ContextMenuPrimitive.Portal
      >["container"];
    }
>(
  (
    {
      className,
      align = "start",
      alignOffset = 0,
      side = "right",
      sideOffset = 4,
      container,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <ContextMenuPrimitive.Portal container={container}>
        <ThemeWrapper>
          <ContextMenuPrimitive.Positioner
            align={align}
            alignOffset={alignOffset}
            side={side}
            sideOffset={sideOffset}
            className="isolate z-50 outline-none"
          >
            <ContextMenuPrimitive.Popup
              ref={ref}
              data-slot="context-menu-content"
              className={cn(
                "z-50 min-w-32 origin-(--transform-origin) overflow-hidden rounded-lg bg-white p-1 text-neutral-900 shadow-lg ring-1 ring-neutral-200 duration-100 outline-none dark:bg-neutral-900 dark:text-neutral-100 dark:ring-neutral-700/80 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                className,
              )}
              {...props}
            >
              {children}
            </ContextMenuPrimitive.Popup>
          </ContextMenuPrimitive.Positioner>
        </ThemeWrapper>
      </ContextMenuPrimitive.Portal>
    );
  },
);
ContextMenuContent.displayName = "ContextMenuContent";

function ContextMenuGroup({ ...props }: ContextMenuPrimitive.Group.Props) {
  return (
    <ContextMenuPrimitive.Group data-slot="context-menu-group" {...props} />
  );
}
ContextMenuGroup.displayName = "ContextMenuGroup";

const ContextMenuLabel = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.GroupLabel>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.GroupLabel> & {
    inset?: boolean;
  }
>(({ className, inset, ...props }, ref) => (
  <ContextMenuPrimitive.GroupLabel
    ref={ref}
    data-slot="context-menu-label"
    data-inset={inset}
    className={cn(
      "px-1.5 py-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 data-inset:pl-7",
      className,
    )}
    {...props}
  />
));
ContextMenuLabel.displayName = "ContextMenuLabel";

const ContextMenuItem = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Item> & {
    inset?: boolean;
    variant?: ContextMenuVariant;
  }
>(({ className, inset, variant, ...props }, ref) => (
  <ContextMenuPrimitive.Item
    ref={ref}
    data-slot="context-menu-item"
    data-inset={inset}
    data-variant={variant}
    className={cn(
      "group/context-menu-item relative flex cursor-default items-center gap-1.5 rounded-sm px-1.5 py-1 text-sm text-neutral-700 transition-colors outline-hidden select-none focus:bg-neutral-100 focus:text-neutral-900 dark:text-neutral-200 dark:focus:bg-neutral-800 dark:focus:text-neutral-100 data-inset:pl-7 data-[variant=destructive]:text-destructive-600 dark:data-[variant=destructive]:text-destructive-400 data-[variant=destructive]:focus:bg-destructive-50 data-[variant=destructive]:focus:text-destructive-700 dark:data-[variant=destructive]:focus:bg-destructive-950/50 dark:data-[variant=destructive]:focus:text-destructive-300 data-disabled:pointer-events-none data-disabled:opacity-50 *:pointer-events-none *:shrink-0 [:where(&_svg)]:size-4",
      className,
    )}
    {...props}
  />
));
ContextMenuItem.displayName = "ContextMenuItem";

function ContextMenuSub({ ...props }: ContextMenuPrimitive.SubmenuRoot.Props) {
  return (
    <ContextMenuPrimitive.SubmenuRoot data-slot="context-menu-sub" {...props} />
  );
}
ContextMenuSub.displayName = "ContextMenuSub";

const ContextMenuSubTrigger = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.SubmenuTrigger>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.SubmenuTrigger> & {
    inset?: boolean;
  }
>(({ className, inset, children, ...props }, ref) => (
  <ContextMenuPrimitive.SubmenuTrigger
    ref={ref}
    data-slot="context-menu-sub-trigger"
    data-inset={inset}
    className={cn(
      "flex cursor-default items-center gap-1.5 rounded-sm px-1.5 py-1 text-sm text-neutral-700 transition-colors outline-hidden select-none focus:bg-neutral-100 focus:text-neutral-900 dark:text-neutral-200 dark:focus:bg-neutral-800 dark:focus:text-neutral-100 data-inset:pl-7 data-open:bg-neutral-100 data-open:text-neutral-900 dark:data-open:bg-neutral-800 dark:data-open:text-neutral-100",
      className,
    )}
    {...props}
  >
    {children}
    <ChevronRightIcon aria-hidden="true" className="ml-auto size-4 shrink-0" />
  </ContextMenuPrimitive.SubmenuTrigger>
));
ContextMenuSubTrigger.displayName = "ContextMenuSubTrigger";

function ContextMenuSubContent({
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuContent>) {
  return (
    <ContextMenuContent
      data-slot="context-menu-sub-content"
      className={cn("shadow-lg", className)}
      side="right"
      {...props}
    />
  );
}
ContextMenuSubContent.displayName = "ContextMenuSubContent";

const ContextMenuCheckboxItem = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.CheckboxItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.CheckboxItem> & {
    inset?: boolean;
  }
>(({ className, children, checked, inset, ...props }, ref) => (
  <ContextMenuPrimitive.CheckboxItem
    ref={ref}
    data-slot="context-menu-checkbox-item"
    data-inset={inset}
    className={cn(
      "relative flex cursor-default items-center gap-1.5 rounded-sm py-1 pr-8 pl-1.5 text-sm text-neutral-700 transition-colors outline-hidden select-none focus:bg-neutral-100 focus:text-neutral-900 dark:text-neutral-200 dark:focus:bg-neutral-800 dark:focus:text-neutral-100 data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50",
      className,
    )}
    checked={checked}
    {...props}
  >
    <span className="pointer-events-none absolute right-2">
      <ContextMenuPrimitive.CheckboxItemIndicator>
        <CheckIcon aria-hidden="true" className="size-4" />
      </ContextMenuPrimitive.CheckboxItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.CheckboxItem>
));
ContextMenuCheckboxItem.displayName = "ContextMenuCheckboxItem";

function ContextMenuRadioGroup({
  ...props
}: ContextMenuPrimitive.RadioGroup.Props) {
  return (
    <ContextMenuPrimitive.RadioGroup
      data-slot="context-menu-radio-group"
      {...props}
    />
  );
}
ContextMenuRadioGroup.displayName = "ContextMenuRadioGroup";

const ContextMenuRadioItem = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.RadioItem>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.RadioItem> & {
    inset?: boolean;
  }
>(({ className, children, inset, ...props }, ref) => (
  <ContextMenuPrimitive.RadioItem
    ref={ref}
    data-slot="context-menu-radio-item"
    data-inset={inset}
    className={cn(
      "relative flex cursor-default items-center gap-1.5 rounded-sm py-1 pr-8 pl-1.5 text-sm text-neutral-700 transition-colors outline-hidden select-none focus:bg-neutral-100 focus:text-neutral-900 dark:text-neutral-200 dark:focus:bg-neutral-800 dark:focus:text-neutral-100 data-inset:pl-7 data-disabled:pointer-events-none data-disabled:opacity-50",
      className,
    )}
    {...props}
  >
    <span className="pointer-events-none absolute right-2">
      <ContextMenuPrimitive.RadioItemIndicator>
        <CircleIcon aria-hidden="true" className="size-2 fill-current" />
      </ContextMenuPrimitive.RadioItemIndicator>
    </span>
    {children}
  </ContextMenuPrimitive.RadioItem>
));
ContextMenuRadioItem.displayName = "ContextMenuRadioItem";

const ContextMenuSeparator = React.forwardRef<
  React.ComponentRef<typeof ContextMenuPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof ContextMenuPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <ContextMenuPrimitive.Separator
    ref={ref}
    data-slot="context-menu-separator"
    className={cn("-mx-1 my-1 h-px bg-neutral-200 dark:bg-neutral-800", className)}
    {...props}
  />
));
ContextMenuSeparator.displayName = "ContextMenuSeparator";

const ContextMenuShortcut = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<"span">
>(({ className, ...props }, ref) => (
  <span
    ref={ref}
    data-slot="context-menu-shortcut"
    className={cn(
      "ml-auto text-xs tracking-widest text-neutral-400 dark:text-neutral-500 group-focus/context-menu-item:text-neutral-600 dark:group-focus/context-menu-item:text-neutral-300",
      className,
    )}
    {...props}
  />
));
ContextMenuShortcut.displayName = "ContextMenuShortcut";

export {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
};
