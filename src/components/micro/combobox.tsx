"use client";

import * as React from "react";

import { Combobox as ComboboxPrimitive } from "@base-ui/react";
import { CheckIcon, ChevronDownIcon, XIcon } from "lucide-react";

import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";
import { ThemeWrapper } from "./theme-provider";

const ComboboxContext = React.createContext<{
  anchor: HTMLElement | null;
  setAnchor: (el: HTMLElement | null) => void;
}>({
  anchor: null,
  setAnchor: () => {},
});

const ComboboxSizeContext = React.createContext(false);

function useComboboxSizeContext(componentName: string) {
  const isInsideCombobox = React.useContext(ComboboxSizeContext);
  if (!isInsideCombobox && process.env.NODE_ENV !== "production") {
    console.warn(
      `[gladvn] <${componentName}> phải được dùng bên trong <Combobox>.`,
    );
  }
}

function Combobox<
  Value = unknown,
  Multiple extends boolean | undefined = false,
>({
  items,
  itemToStringLabel,
  children,
  size = "md",
  className,
  ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple> & {
  size?: Size;
  className?: string;
}) {
  const [anchor, setAnchor] = React.useState<HTMLElement | null>(null);
  const ctxValue = React.useMemo(() => ({ anchor, setAnchor }), [anchor]);

  const { "data-testid": dataTestId, ...primitiveProps } =
    props as typeof props & { "data-testid"?: string };

  return (
    <ComboboxContext.Provider value={ctxValue}>
      <div
        data-slot="combobox"
        data-size={size}
        data-testid={dataTestId}
        className={cn("group/combobox min-w-0", className)}
      >
        <ComboboxPrimitive.Root
          items={items}
          itemToStringLabel={itemToStringLabel}
          {...primitiveProps}
        >
          <ComboboxSizeContext value={true}>{children}</ComboboxSizeContext>
        </ComboboxPrimitive.Root>
      </div>
    </ComboboxContext.Provider>
  );
}

function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props) {
  return <ComboboxPrimitive.Value data-slot="combobox-value" {...props} />;
}

export type ComboboxTriggerProps = ComboboxPrimitive.Trigger.Props & {
  size?: Size;
};

function ComboboxTrigger({
  className,
  children,
  size = "md",
  ...props
}: ComboboxTriggerProps) {
  useComboboxSizeContext("ComboboxTrigger");

  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-trigger"
      className={cn(
        "inline-flex min-w-0 items-center justify-between rounded-lg border border-neutral-200 bg-white whitespace-nowrap text-neutral-900 transition-colors outline-none select-none hover:border-neutral-300 hover:bg-neutral-50 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 data-placeholder:text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:hover:bg-neutral-800 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25 dark:data-placeholder:text-neutral-400 [&_[data-slot=combobox-value]]:min-w-0 [&_[data-slot=combobox-value]]:truncate [:where(&>svg)]:pointer-events-none [:where(&>svg)]:size-4 [:where(&>svg)]:shrink-0",
        {
          "h-7 gap-1 px-2 py-0.5 text-xs": size === "sm",
          "h-8 gap-1.5 px-2.5 py-1 text-sm": size === "md",
          "h-9 gap-2 px-3 py-1.5 text-sm": size === "lg",
        },
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none size-4 shrink-0 text-neutral-500 dark:text-neutral-400"
      />
    </ComboboxPrimitive.Trigger>
  );
}

type ComboboxDropdownIconProps = Omit<
  ComboboxPrimitive.Trigger.Props,
  "children"
>;

function ComboboxDropdownIcon({
  className,
  "aria-label": ariaLabel = "Toggle options",
  ...props
}: ComboboxDropdownIconProps) {
  useComboboxSizeContext("ComboboxDropdownIcon");

  return (
    <ComboboxPrimitive.Trigger
      data-slot="combobox-dropdown-icon"
      aria-label={ariaLabel}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-sm text-neutral-500 transition-colors outline-none hover:text-neutral-900 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:text-neutral-400 dark:hover:text-neutral-100 dark:focus-visible:ring-primary-400/25 [:where(&>svg)]:size-4",
        "[:where([data-slot=combobox][data-size=sm]_&)]:size-5.5",
        "[:where([data-slot=combobox][data-size=sm]_&>svg)]:size-3.5",
        "[:where([data-slot=combobox][data-size=md]_&)]:size-6.5",
        "[:where([data-slot=combobox][data-size=lg]_&)]:size-7",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none size-4"
      />
    </ComboboxPrimitive.Trigger>
  );
}

function ComboboxClear({
  className,
  "aria-label": ariaLabel = "Clear selection",
  ...props
}: ComboboxPrimitive.Clear.Props) {
  useComboboxSizeContext("ComboboxClear");

  return (
    <ComboboxPrimitive.Clear
      data-slot="combobox-clear"
      aria-label={ariaLabel}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-sm text-neutral-500 transition-colors outline-none hover:bg-neutral-100 hover:text-neutral-900 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:pointer-events-none disabled:opacity-50 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:focus-visible:ring-primary-400/25 [:where(&>svg)]:size-4",
        "[:where([data-slot=combobox][data-size=sm]_&)]:size-5.5",
        "[:where([data-slot=combobox][data-size=sm]_&>svg)]:size-3.5",
        "[:where([data-slot=combobox][data-size=md]_&)]:size-6.5",
        "[:where([data-slot=combobox][data-size=lg]_&)]:size-7",
        className,
      )}
      {...props}
    >
      <XIcon
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none size-4"
      />
    </ComboboxPrimitive.Clear>
  );
}

export type ComboboxInputProps = Omit<ComboboxPrimitive.Input.Props, "size"> & {
  size?: Size;
};

function ComboboxInput({
  className,
  size = "md",
  ...props
}: ComboboxInputProps) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-input"
      className={cn(
        "flex min-w-0 flex-1 rounded-lg border border-neutral-200 bg-white text-neutral-900 transition-colors outline-none hover:border-neutral-300 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-neutral-500 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:cursor-not-allowed disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:placeholder:text-neutral-400 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25",
        {
          "h-7 px-2 py-0.5 text-xs": size === "sm",
          "h-8 px-2.5 py-1 text-sm": size === "md",
          "h-9 px-3 py-1.5 text-sm": size === "lg",
        },
        "in-data-[slot=input-group]:h-auto in-data-[slot=input-group]:rounded-none in-data-[slot=input-group]:border-0 in-data-[slot=input-group]:bg-transparent in-data-[slot=input-group]:focus-visible:ring-0 in-data-[slot=input-group]:focus-visible:outline-none dark:in-data-[slot=input-group]:bg-transparent",
        className,
      )}
      {...props}
    />
  );
}

const ComboboxContent = React.forwardRef<
  HTMLDivElement,
  ComboboxPrimitive.Popup.Props &
    Pick<
      ComboboxPrimitive.Positioner.Props,
      "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
    > & {
      container?: React.ComponentProps<
        typeof ComboboxPrimitive.Portal
      >["container"];
    }
>(
  (
    {
      className,
      side = "bottom",
      sideOffset = 4,
      align = "start",
      alignOffset = 0,
      anchor,
      container,
      ...props
    },
    ref,
  ) => {
    const { anchor: contextAnchor } = React.useContext(ComboboxContext);
    return (
      <ComboboxPrimitive.Portal container={container}>
        <ThemeWrapper>
          <ComboboxPrimitive.Positioner
            side={side}
            sideOffset={sideOffset}
            align={align}
            alignOffset={alignOffset}
            anchor={anchor ?? contextAnchor}
            className="isolate z-50"
          >
            <ComboboxPrimitive.Popup
              ref={ref}
              data-slot="combobox-content"
              className={cn(
                "group/combobox-content relative max-h-(--available-height) min-w-(--anchor-width) max-w-[calc(100vw-2rem)] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg bg-white p-1 text-neutral-900 shadow-lg ring-1 ring-neutral-200 duration-100 outline-none dark:bg-neutral-900 dark:text-neutral-100 dark:ring-neutral-700/80 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
                className,
              )}
              {...props}
            />
          </ComboboxPrimitive.Positioner>
        </ThemeWrapper>
      </ComboboxPrimitive.Portal>
    );
  },
);
ComboboxContent.displayName = "ComboboxContent";

function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn(
        "no-scrollbar max-h-[min(calc(--spacing(72)-(--spacing(9))),calc(var(--available-height)-(--spacing(9))))] scroll-py-1 overflow-y-auto overscroll-contain data-empty:hidden",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm text-neutral-700 transition-colors outline-hidden select-none dark:text-neutral-200 data-highlighted:bg-neutral-100 data-highlighted:text-neutral-900 dark:data-highlighted:bg-neutral-800 dark:data-highlighted:text-neutral-100 data-disabled:pointer-events-none data-disabled:opacity-50 [:where(&>svg)]:pointer-events-none [:where(&>svg)]:size-4 [:where(&>svg)]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center text-primary-600 dark:text-primary-400" />
        }
      >
        <CheckIcon
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none"
        />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  );
}

function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props) {
  return (
    <ComboboxPrimitive.Group
      data-slot="combobox-group"
      className={cn(className)}
      {...props}
    />
  );
}

function ComboboxLabel({
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props) {
  return (
    <ComboboxPrimitive.GroupLabel
      data-slot="combobox-label"
      className={cn(
        "px-2 py-1.5 text-xs font-medium text-neutral-500 dark:text-neutral-400",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props) {
  return (
    <ComboboxPrimitive.Collection data-slot="combobox-collection" {...props} />
  );
}

function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn(
        "hidden justify-center py-2 text-center text-sm text-neutral-500 dark:text-neutral-400 group-data-empty/combobox-content:flex",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxSeparator({
  className,
  ...props
}: ComboboxPrimitive.Separator.Props) {
  return (
    <ComboboxPrimitive.Separator
      data-slot="combobox-separator"
      className={cn("my-1 h-px bg-neutral-200 dark:bg-neutral-800", className)}
      {...props}
    />
  );
}

function ComboboxChips({
  className,
  size = "md",
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props & { size?: Size }) {
  return (
    <ComboboxPrimitive.Chips
      data-slot="combobox-chips"
      data-size={size}
      className={cn(
        "group/combobox-chips flex min-w-0 flex-wrap items-center gap-1 rounded-lg border border-neutral-200 bg-white bg-clip-padding text-neutral-900 transition-colors hover:border-neutral-300 focus-within:border-primary-600 focus-within:ring-3 focus-within:ring-primary-500/20 has-aria-invalid:border-destructive-500 has-aria-invalid:focus-within:border-destructive-600 has-aria-invalid:focus-within:ring-3 has-aria-invalid:focus-within:ring-destructive-500/20 has-[[data-slot=combobox-chip]]:px-1 has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:focus-within:border-primary-400 dark:focus-within:ring-primary-400/25 dark:has-aria-invalid:border-destructive-500 dark:has-aria-invalid:focus-within:border-destructive-400 dark:has-aria-invalid:focus-within:ring-destructive-400/25",
        "data-[size=sm]:min-h-7 data-[size=sm]:px-2 data-[size=sm]:py-0.5 data-[size=sm]:text-xs",
        "data-[size=md]:min-h-8 data-[size=md]:px-2.5 data-[size=md]:py-1 data-[size=md]:text-sm",
        "data-[size=lg]:min-h-9 data-[size=lg]:px-3 data-[size=lg]:py-1 data-[size=lg]:text-sm",
        className,
      )}
      {...props}
    />
  );
}

function ComboboxChip<T = unknown>({
  className,
  children,
  showRemove = true,
  removeLabel,
  value,
  ...props
}: Omit<ComboboxPrimitive.Chip.Props, "value"> & {
  value?: T;
  showRemove?: boolean;
  removeLabel?: string;
}) {
  return (
    <ComboboxPrimitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "flex w-fit items-center justify-center gap-1 rounded-sm bg-neutral-100 px-1.5 font-medium whitespace-nowrap text-neutral-800 has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 has-data-[slot=combobox-chip-remove]:pr-0.5 dark:bg-neutral-800 dark:text-neutral-200",
        "[:where([data-slot=combobox-chips][data-size=sm]_&)]:h-4 [:where([data-slot=combobox-chips][data-size=sm]_&)]:text-xs",
        "[:where([data-slot=combobox-chips][data-size=md]_&)]:h-5 [:where([data-slot=combobox-chips][data-size=md]_&)]:text-xs",
        "[:where([data-slot=combobox-chips][data-size=lg]_&)]:h-6 [:where([data-slot=combobox-chips][data-size=lg]_&)]:text-sm",
        className,
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <ComboboxPrimitive.ChipRemove
          aria-label={
            removeLabel ??
            (value !== undefined ? `Remove ${String(value)}` : "Remove")
          }
          className="flex size-4 items-center justify-center rounded-sm text-neutral-500 transition-colors outline-none hover:bg-neutral-200 hover:text-neutral-900 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-100 dark:focus-visible:ring-primary-400/25"
          data-slot="combobox-chip-remove"
        >
          <XIcon
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none size-3"
          />
        </ComboboxPrimitive.ChipRemove>
      )}
    </ComboboxPrimitive.Chip>
  );
}

function ComboboxChipsInput({
  className,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      data-slot="combobox-chip-input"
      className={cn(
        "min-w-16 flex-1 bg-transparent text-neutral-900 outline-none placeholder:text-neutral-500 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-100 dark:text-neutral-100 dark:placeholder:text-neutral-400",
        "[:where([data-slot=combobox-chips][data-size=sm]_&)]:h-4",
        "[:where([data-slot=combobox-chips][data-size=md]_&)]:h-5",
        "[:where([data-slot=combobox-chips][data-size=lg]_&)]:h-6",
        className,
      )}
      {...props}
    />
  );
}

function useComboboxContext() {
  const context = React.useContext(ComboboxContext);
  if (context.setAnchor === undefined) {
    throw new Error("useComboboxContext must be used within a Combobox");
  }
  return context;
}

const ComboboxAnchor = React.forwardRef<
  HTMLDivElement,
  React.ComponentPropsWithoutRef<"div">
>(({ className, ...props }, ref) => {
  const { setAnchor } = useComboboxContext();

  const handleRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      setAnchor(node);
      if (typeof ref === "function") ref(node);
      else if (ref) {
        (ref as React.RefObject<HTMLDivElement | null>).current = node;
      }
    },
    [setAnchor, ref],
  );

  return (
    <div
      ref={handleRef}
      data-slot="combobox-anchor"
      className={className}
      {...props}
    />
  );
});
ComboboxAnchor.displayName = "ComboboxAnchor";

export {
  Combobox,
  ComboboxAnchor,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxClear,
  ComboboxCollection,
  ComboboxContent,
  ComboboxDropdownIcon,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTrigger,
  ComboboxValue,
  useComboboxContext,
};
