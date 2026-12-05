"use client";

import * as React from "react";

import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "../../lib/utils";

const InputGroupContext = React.createContext(false);

function useInputGroupContext(componentName: string) {
  const isInsideInputGroup = React.useContext(InputGroupContext);
  if (!isInsideInputGroup && process.env.NODE_ENV !== "production") {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <InputGroup>.`,
    );
  }
}

const inputGroupVariants = cva(
  [
    "group/input-group relative flex min-w-0 items-center overflow-hidden rounded-lg border border-neutral-200 bg-white text-neutral-900 transition-colors outline-none hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700",
    "has-disabled:cursor-not-allowed has-disabled:bg-neutral-100/60 has-disabled:opacity-50 dark:has-disabled:bg-neutral-800/60",
    "has-[[data-slot=input-group-control]:focus-visible]:border-primary-600",
    "has-[[data-slot=input-group-control]:focus-visible]:ring-3",
    "has-[[data-slot=input-group-control]:focus-visible]:ring-primary-500/20",
    "dark:has-[[data-slot=input-group-control]:focus-visible]:border-primary-400",
    "dark:has-[[data-slot=input-group-control]:focus-visible]:ring-primary-400/25",
    "has-[[data-slot][aria-invalid=true]]:border-destructive-500",
    "has-[[data-slot][aria-invalid=true]:focus-visible]:border-destructive-600",
    "has-[[data-slot][aria-invalid=true]:focus-visible]:ring-3",
    "has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive-500/20",
    "dark:has-[[data-slot][aria-invalid=true]]:border-destructive-500",
    "dark:has-[[data-slot][aria-invalid=true]:focus-visible]:border-destructive-400",
    "dark:has-[[data-slot][aria-invalid=true]:focus-visible]:ring-destructive-400/25",
  ],
  {
    variants: {
      size: {
        sm: "min-h-7",
        md: "min-h-8",
        lg: "min-h-9",
      },
    },
  },
);

const InputGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div"> &
    VariantProps<typeof inputGroupVariants>
>(function InputGroup({ className, size = "md", children, ...props }, ref) {
  return (
    <div
      ref={ref}
      data-slot="input-group"
      data-size={size}
      role="group"
      className={cn(inputGroupVariants({ size }), className)}
      {...props}
    >
      <InputGroupContext.Provider value={true}>
        {children}
      </InputGroupContext.Provider>
    </div>
  );
});
InputGroup.displayName = "InputGroup";

const inputGroupAddonVariants = cva(
  [
    "flex h-auto cursor-text items-center justify-center gap-1.5 font-medium text-neutral-500 select-none dark:text-neutral-400",
    "group-has-[[data-slot][aria-invalid=true]]/input-group:text-destructive-600 dark:group-has-[[data-slot][aria-invalid=true]]/input-group:text-destructive-400",
    "[:where([data-slot=input-group][data-size=sm]_&)]:text-xs",
    "[:where([data-slot=input-group][data-size=md]_&)]:text-sm",
    "[:where([data-slot=input-group][data-size=lg]_&)]:text-sm",
    "[:where(&>svg)]:pointer-events-none",
    "[:where([data-slot=input-group][data-size=sm]_&>svg)]:size-3.5",
    "[:where([data-slot=input-group][data-size=md]_&>svg)]:size-4",
    "[:where([data-slot=input-group][data-size=lg]_&>svg)]:size-4",
  ],
  {
    variants: {
      align: {
        start: "order-first pl-2 pr-1",
        end: "order-last pl-1 pr-2",
      },
    },
  },
);

const InputGroupAddon = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div"> &
    VariantProps<typeof inputGroupAddonVariants>
>(function InputGroupAddon(
  { className, align = "start", onClick, ...props },
  ref,
) {
  useInputGroupContext("InputGroupAddon");

  const handleClick = React.useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      onClick?.(e);
      if ((e.target as HTMLElement).closest("button")) return;
      e.currentTarget.parentElement
        ?.querySelector<HTMLElement>("input, textarea")
        ?.focus();
    },
    [onClick],
  );

  return (
    <div
      ref={ref}
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={handleClick}
      {...props}
    />
  );
});
InputGroupAddon.displayName = "InputGroupAddon";

const InputGroupText = React.forwardRef<
  HTMLSpanElement,
  React.ComponentPropsWithoutRef<"span">
>(function InputGroupText({ className, ...props }, ref) {
  useInputGroupContext("InputGroupText");
  return (
    <span
      ref={ref}
      data-slot="input-group-text"
      className={cn(
        "flex items-center gap-1.5 text-neutral-500 dark:text-neutral-400",
        "[:where([data-slot=input-group][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=input-group][data-size=md]_&)]:text-sm",
        "[:where([data-slot=input-group][data-size=lg]_&)]:text-sm",
        "[:where(&>svg)]:pointer-events-none",
        "[:where([data-slot=input-group][data-size=sm]_&>svg)]:size-3.5",
        "[:where([data-slot=input-group][data-size=md]_&>svg)]:size-4",
        "[:where([data-slot=input-group][data-size=lg]_&>svg)]:size-4",
        className,
      )}
      {...props}
    />
  );
});
InputGroupText.displayName = "InputGroupText";

const inputGroupButtonVariants = cva(
  [
    "inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 font-medium whitespace-nowrap transition-colors duration-150 select-none outline-none",
    "focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:ring-primary-400/25",
    "disabled:pointer-events-none disabled:opacity-50",
    "[:where([data-slot=input-group][data-size=sm]_&>svg)]:size-3.5",
    "[:where([data-slot=input-group][data-size=md]_&>svg)]:size-4",
    "[:where([data-slot=input-group][data-size=lg]_&>svg)]:size-4",
  ],
  {
    variants: {
      variant: {
        ghost:
          "bg-transparent text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        solid:
          "bg-primary-600 text-white hover:bg-primary-700 dark:bg-primary-600 dark:text-white dark:hover:bg-primary-500",
        soft: "bg-neutral-100 text-neutral-700 hover:bg-neutral-200 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700",
        outline:
          "border border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800",
      },
      icon: {
        true: [
          "mx-1 self-center rounded-md",
          "[:where([data-slot=input-group][data-size=sm]_&)]:size-5",
          "[:where([data-slot=input-group][data-size=md]_&)]:size-6",
          "[:where([data-slot=input-group][data-size=lg]_&)]:size-7",
        ],
        false: [
          "self-stretch border-neutral-200 dark:border-neutral-800 [&:not(:first-child)]:border-l [&:not(:last-child)]:border-r",
          "[:where([data-slot=input-group][data-size=sm]_&)]:px-2",
          "[:where([data-slot=input-group][data-size=sm]_&)]:text-xs",
          "[:where([data-slot=input-group][data-size=md]_&)]:px-2.5",
          "[:where([data-slot=input-group][data-size=md]_&)]:text-sm",
          "[:where([data-slot=input-group][data-size=lg]_&)]:px-3",
          "[:where([data-slot=input-group][data-size=lg]_&)]:text-sm",
        ],
      },
    },
  },
);

type InputGroupButtonProps = React.ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof inputGroupButtonVariants>;

const InputGroupButton = React.forwardRef<
  HTMLButtonElement,
  InputGroupButtonProps
>(function InputGroupButton(
  { className, type = "button", variant = "ghost", icon = false, ...props },
  ref,
) {
  useInputGroupContext("InputGroupButton");
  return (
    <button
      ref={ref}
      type={type}
      data-slot="input-group-button"
      className={cn(inputGroupButtonVariants({ variant, icon }), className)}
      {...props}
    />
  );
});
InputGroupButton.displayName = "InputGroupButton";

const InputGroupInput = React.forwardRef<
  HTMLInputElement,
  React.ComponentPropsWithoutRef<"input">
>(function InputGroupInput({ className, ...props }, ref) {
  useInputGroupContext("InputGroupInput");
  return (
    <input
      ref={ref}
      data-slot="input-group-control"
      className={cn(
        "min-w-0 flex-1 bg-transparent text-neutral-900 outline-none placeholder:text-neutral-400 disabled:cursor-not-allowed dark:text-neutral-100 dark:placeholder:text-neutral-500",
        "[:where([data-slot=input-group][data-size=sm]_&)]:px-2",
        "[:where([data-slot=input-group][data-size=sm]_&)]:py-0.5",
        "[:where([data-slot=input-group][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=input-group][data-size=md]_&)]:px-2.5",
        "[:where([data-slot=input-group][data-size=md]_&)]:py-1",
        "[:where([data-slot=input-group][data-size=md]_&)]:text-sm",
        "[:where([data-slot=input-group][data-size=lg]_&)]:px-3",
        "[:where([data-slot=input-group][data-size=lg]_&)]:py-1.5",
        "[:where([data-slot=input-group][data-size=lg]_&)]:text-sm",
        className,
      )}
      {...props}
    />
  );
});
InputGroupInput.displayName = "InputGroupInput";

const InputGroupTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentPropsWithoutRef<"textarea">
>(function InputGroupTextarea({ className, ...props }, ref) {
  useInputGroupContext("InputGroupTextarea");
  return (
    <textarea
      ref={ref}
      data-slot="input-group-control"
      className={cn(
        "min-w-0 flex-1 resize-none bg-transparent py-2 text-neutral-900 outline-none placeholder:text-neutral-400 disabled:cursor-not-allowed dark:text-neutral-100 dark:placeholder:text-neutral-500",
        "[:where([data-slot=input-group][data-size=sm]_&)]:px-2",
        "[:where([data-slot=input-group][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=input-group][data-size=md]_&)]:px-2.5",
        "[:where([data-slot=input-group][data-size=md]_&)]:text-sm",
        "[:where([data-slot=input-group][data-size=lg]_&)]:px-3",
        "[:where([data-slot=input-group][data-size=lg]_&)]:text-sm",
        className,
      )}
      {...props}
    />
  );
});
InputGroupTextarea.displayName = "InputGroupTextarea";

export {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
  InputGroupTextarea,
};
