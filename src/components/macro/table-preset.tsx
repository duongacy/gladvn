"use client";

import * as React from "react";

import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";

import { cn } from "../../lib/utils";

type TablePresetProps = Omit<React.ComponentPropsWithoutRef<"div">, "title"> & {
  title?: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  titleAs?: "h1" | "h2";
  tabs?: React.ReactNode;
  banner?: React.ReactNode;
  filter?: React.ReactNode;
  isFetching?: boolean;
  fetchingAriaLabel?: string;
  head?: React.ReactNode;
  empty?: React.ReactNode;
  pagination?: React.ReactNode;
  striped?: boolean;
  children?: React.ReactNode;
};

const VERTICAL_SCROLLBAR_STYLE = {
  top: "var(--table-header-h, 0px)",
} as React.CSSProperties;

const TablePreset = React.forwardRef<HTMLDivElement, TablePresetProps>(
  (
    {
      title,
      description,
      action,
      titleAs = "h2",
      tabs,
      banner,
      filter,
      isFetching = false,
      fetchingAriaLabel = "Updating table data",
      head,
      empty,
      pagination,
      striped = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const scrollRootRef = React.useRef<HTMLDivElement | null>(null);
    const viewportRef = React.useRef<HTMLDivElement | null>(null);

    React.useEffect(() => {
      const viewport = viewportRef.current;
      const root = scrollRootRef.current;
      if (!viewport || !root) return;

      const thead = viewport.querySelector("thead");
      if (!thead) {
        root.style.setProperty("--table-header-h", "0px");
        return;
      }

      const updateHeaderHeight = () => {
        const rect = thead.getBoundingClientRect();
        root.style.setProperty("--table-header-h", `${Math.round(rect.height)}px`);
      };

      updateHeaderHeight();

      if (typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(updateHeaderHeight);
      observer.observe(thead);
      return () => observer.disconnect();
    }, [head, empty]);

    const HeadingTag = titleAs;
    const hasHeader = Boolean(title || description || action);
    const hasEmpty = Boolean(empty);

    return (
      <div
        ref={ref}
        data-slot="table-preset"
        className={cn(
          "relative flex min-w-0 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",
          className,
        )}
        {...props}
      >
        {(hasHeader || tabs) && (
          <div
            data-slot="table-preset-top"
            className="shrink-0 border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
          >
            {hasHeader && (
              <div
                data-slot="table-preset-header"
                className="flex flex-wrap items-end justify-between gap-3 px-4 py-3.5"
              >
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  {title && (
                    <HeadingTag
                      data-slot="table-preset-title"
                      className={cn(
                        "font-heading font-semibold tracking-tight text-neutral-900 dark:text-neutral-100",
                        {
                          "text-lg": titleAs === "h1",
                          "text-base": titleAs === "h2",
                        },
                      )}
                    >
                      {title}
                    </HeadingTag>
                  )}
                  {description && (
                    <p
                      data-slot="table-preset-description"
                      className="text-sm text-neutral-500 dark:text-neutral-400"
                    >
                      {description}
                    </p>
                  )}
                </div>
                {action && (
                  <div
                    data-slot="table-preset-action"
                    className="flex shrink-0 items-center gap-2"
                  >
                    {action}
                  </div>
                )}
              </div>
            )}

            {tabs && (
              <div
                data-slot="table-preset-tabs"
                className="px-4 **:data-[slot=tabs-list]:border-b-0"
              >
                {tabs}
              </div>
            )}
          </div>
        )}

        {banner && (
          <div
            data-slot="table-preset-banner"
            className="shrink-0 border-b border-neutral-200 bg-neutral-50/70 px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-900/70"
          >
            {banner}
          </div>
        )}

        {filter && (
          <div
            data-slot="table-preset-filter"
            className="min-w-0 shrink-0 border-b border-neutral-200 bg-neutral-50/50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/60"
          >
            {filter}
          </div>
        )}

        {isFetching && (
          <div
            data-slot="table-preset-fetching"
            role="progressbar"
            aria-label={fetchingAriaLabel}
            aria-busy="true"
            className="h-0.5 shrink-0 overflow-hidden bg-primary-100 dark:bg-primary-950"
          >
            <div className="h-full w-1/3 animate-pulse bg-primary-600 dark:bg-primary-400" />
          </div>
        )}

        <ScrollAreaPrimitive.Root
          ref={scrollRootRef}
          data-slot="table-scroll-area"
          className={cn("relative flex min-h-0 flex-col", {
            "flex-1": !hasEmpty,
            "flex-none": hasEmpty,
          })}
        >
          <ScrollAreaPrimitive.Viewport
            ref={viewportRef}
            tabIndex={0}
            data-slot="table-viewport"
            data-striped={striped ? "" : undefined}
            className="group/table min-h-0 flex-1 overflow-auto outline-none focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:ring-primary-400/25"
          >
            <ScrollAreaPrimitive.Content data-slot="table-scroll-content">
              <table
                data-slot="table"
                className="min-w-full border-separate border-spacing-0 caption-bottom text-sm text-neutral-900 dark:text-neutral-100 **:data-[slot=table-header]:sticky **:data-[slot=table-header]:top-0 **:data-[slot=table-header]:z-20"
              >
                {head}
                {!hasEmpty && children}
              </table>
            </ScrollAreaPrimitive.Content>
          </ScrollAreaPrimitive.Viewport>

          <ScrollAreaPrimitive.Scrollbar
            orientation="vertical"
            data-slot="table-scrollbar-vertical"
            style={VERTICAL_SCROLLBAR_STYLE}
            className="pointer-events-auto absolute right-0 bottom-0 z-30 flex w-2 touch-none p-px transition-opacity select-none"
          >
            <ScrollAreaPrimitive.Thumb
              data-slot="table-scrollbar-thumb"
              className="relative flex-1 rounded-full bg-neutral-300/80 transition-colors hover:bg-neutral-400 dark:bg-neutral-700/80 dark:hover:bg-neutral-600"
            />
          </ScrollAreaPrimitive.Scrollbar>

          <ScrollAreaPrimitive.Scrollbar
            orientation="horizontal"
            data-slot="table-scrollbar-horizontal"
            className="pointer-events-auto flex h-2 touch-none flex-col p-px transition-opacity select-none"
          >
            <ScrollAreaPrimitive.Thumb
              data-slot="table-scrollbar-thumb"
              className="relative flex-1 rounded-full bg-neutral-300/80 transition-colors hover:bg-neutral-400 dark:bg-neutral-700/80 dark:hover:bg-neutral-600"
            />
          </ScrollAreaPrimitive.Scrollbar>
        </ScrollAreaPrimitive.Root>

        {hasEmpty && (
          <div
            data-slot="table-preset-empty"
            className="flex min-h-0 flex-1 flex-col items-center justify-center *:data-[slot=empty]:rounded-none *:data-[slot=empty]:border-0"
          >
            {empty}
          </div>
        )}

        {pagination && (
          <div
            data-slot="table-preset-pagination"
            className="shrink-0 border-t border-neutral-200 bg-white px-4 py-2.5 dark:border-neutral-800 dark:bg-neutral-900"
          >
            {pagination}
          </div>
        )}
      </div>
    );
  },
);
TablePreset.displayName = "TablePreset";

export { TablePreset };
export type { TablePresetProps };
