import * as React from "react";

import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva } from "class-variance-authority";

import { Separator } from "../../components/micro/separator";
import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

const ItemContext = React.createContext(false);

function useItemContext(componentName: string) {
  const isInsideItem = React.useContext(ItemContext);
  if (!isInsideItem && process.env.NODE_ENV !== "production") {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <Item>.`,
    );
  }
}

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="list"
      data-slot="item-group"
      className={cn(
        "group/item-group flex flex-col gap-4 has-data-[size=sm]:gap-2.5 has-data-[size=xs]:gap-2",
        className,
      )}
      {...props}
    />
  );
}

function ItemSeparator({
  className,
  ...props
}: React.ComponentProps<typeof Separator>) {
  return (
    <Separator
      data-slot="item-separator"
      orientation="horizontal"
      className={cn("my-2", className)}
      {...props}
    />
  );
}

const itemVariants = cva(
  "group/item flex flex-wrap items-center rounded-lg border border-transparent text-sm text-neutral-900 transition-colors duration-100 outline-none focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:text-neutral-100 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 [&_a]:transition-colors [&_a]:hover:bg-neutral-100 dark:[&_a]:hover:bg-neutral-800",
  {
    variants: {
      variant: {
        outline:
          "border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900",
        muted:
          "border-transparent bg-neutral-100/70 dark:bg-neutral-800/60",
      },
      size: {
        sm: "gap-1 px-2.5 py-2 in-data-[slot=dropdown-menu-content]:p-0",
        md: "gap-1.5 px-3 py-2.5",
        lg: "gap-2 px-3.5 py-2.5",
      },
    },
  },
);

function Item({
  className,
  variant,
  size = "md",
  render,
  children,
  ...props
}: useRender.ComponentProps<"div"> & {
  variant?: "outline" | "muted";
  size?: Size;
}) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        "data-slot": "item",
        "data-size": size,
        className: cn(itemVariants({ variant, size }), className),
        children: (
          <ItemContext.Provider value={true}>{children}</ItemContext.Provider>
        ),
      } as React.ComponentProps<"div">,
      props,
    ),
    render,
    state: {
      slot: "item",
      variant,
      size,
    },
  });
}

const itemMediaVariants = cva(
  "flex shrink-0 items-center justify-center gap-2 bg-transparent group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start [&>svg]:pointer-events-none",
  {
    variants: {
      variant: {
        icon: "[:where(&_svg)]:size-4",
        image:
          "overflow-hidden rounded-sm [&>img]:size-full [&>img]:object-cover [:where([data-slot=item][data-size=sm]_&)]:size-8 [:where([data-slot=item][data-size=md]_&)]:size-10 [:where([data-slot=item][data-size=lg]_&)]:size-12",
      },
    },
  },
);

function ItemMedia({
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & { variant?: "icon" | "image" }) {
  useItemContext("ItemMedia");
  return (
    <div
      data-slot="item-media"
      data-variant={variant}
      className={cn(itemMediaVariants({ variant }), className)}
      {...props}
    />
  );
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
  useItemContext("ItemContent");
  return (
    <div
      data-slot="item-content"
      className={cn(
        "flex flex-1 flex-col [&+[data-slot=item-content]]:flex-none",
        "[:where([data-slot=item][data-size=sm]_&)]:gap-0.5",
        "[:where([data-slot=item][data-size=md]_&)]:gap-1",
        "[:where([data-slot=item][data-size=lg]_&)]:gap-1.5",
        className,
      )}
      {...props}
    />
  );
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
  useItemContext("ItemTitle");
  return (
    <div
      data-slot="item-title"
      className={cn(
        "line-clamp-1 flex w-fit items-center gap-2 leading-snug font-medium text-neutral-900 underline-offset-4 dark:text-neutral-100",
        "[:where([data-slot=item][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=item][data-size=md]_&)]:text-sm",
        "[:where([data-slot=item][data-size=lg]_&)]:text-base",
        className,
      )}
      {...props}
    />
  );
}

function ItemDescription({ className, ...props }: React.ComponentProps<"p">) {
  useItemContext("ItemDescription");
  return (
    <p
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-left leading-normal font-normal text-neutral-500 dark:text-neutral-400 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary-600 dark:[&>a:hover]:text-primary-400",
        "[:where([data-slot=item][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=item][data-size=md]_&)]:text-sm",
        "[:where([data-slot=item][data-size=lg]_&)]:text-base",
        className,
      )}
      {...props}
    />
  );
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
  useItemContext("ItemActions");
  return (
    <div
      data-slot="item-actions"
      className={cn("flex items-center gap-2", className)}
      {...props}
    />
  );
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
  useItemContext("ItemHeader");
  return (
    <div
      data-slot="item-header"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className,
      )}
      {...props}
    />
  );
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
  useItemContext("ItemFooter");
  return (
    <div
      data-slot="item-footer"
      className={cn(
        "flex basis-full items-center justify-between gap-2",
        className,
      )}
      {...props}
    />
  );
}

export {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemFooter,
  ItemGroup,
  ItemHeader,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
};
