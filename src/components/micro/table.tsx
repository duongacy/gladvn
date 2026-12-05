"use client";

import * as React from "react";

import { ChevronDown, ChevronUp } from "lucide-react";

import { cn } from "../../lib/utils";

type TableProps = React.ComponentProps<"div"> & {
  striped?: boolean;
};

const Table = React.forwardRef<HTMLDivElement, TableProps>(
  ({ className, striped = false, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        tabIndex={0}
        data-slot="table-container"
        data-striped={striped ? "" : undefined}
        className={cn(
          "group/table relative flex flex-col overflow-x-auto outline-none focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:ring-primary-400/25",
          className,
        )}
        {...props}
      >
        <table
          data-slot="table"
          className="border-separate border-spacing-0 caption-bottom text-sm text-neutral-900 dark:text-neutral-100"
        >
          {children}
        </table>
      </div>
    );
  },
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"thead">
>(({ className, ...props }, ref) => {
  return (
    <thead
      ref={ref}
      data-slot="table-header"
      className={cn("bg-neutral-100 dark:bg-neutral-800", className)}
      {...props}
    />
  );
});
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"tbody">
>(({ className, ...props }, ref) => {
  return (
    <tbody
      ref={ref}
      data-slot="table-body"
      className={cn(
        "[&>tr:last-child>td]:border-b-0 [&>tr:last-child>th]:border-b-0",
        className,
      )}
      {...props}
    />
  );
});
TableBody.displayName = "TableBody";

const TableFooter = React.forwardRef<
  HTMLTableSectionElement,
  React.ComponentProps<"tfoot">
>(({ className, ...props }, ref) => {
  return (
    <tfoot
      ref={ref}
      data-slot="table-footer"
      className={cn(
        "bg-neutral-100/70 font-medium text-neutral-900 dark:bg-neutral-800/50 dark:text-neutral-100 [&>tr>td]:border-t [&>tr>td]:border-t-neutral-200 dark:[&>tr>td]:border-t-neutral-800 [&>tr:last-child>td]:border-b-0",
        className,
      )}
      {...props}
    />
  );
});
TableFooter.displayName = "TableFooter";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.ComponentProps<"tr">
>(({ className, ...props }, ref) => {
  return (
    <tr
      ref={ref}
      data-slot="table-row"
      className={cn(
        "transition-colors",
        "[:where([data-striped]_tbody>&:nth-child(odd))]:bg-white [:where([data-striped]_tbody>&:nth-child(even))]:bg-neutral-50/70 dark:[:where([data-striped]_tbody>&:nth-child(odd))]:bg-neutral-900 dark:[:where([data-striped]_tbody>&:nth-child(even))]:bg-neutral-800/40",
        "in-[tbody]:hover:bg-neutral-100/70 dark:in-[tbody]:hover:bg-neutral-800/70",
        "in-[tbody]:has-aria-expanded:bg-neutral-100/70 dark:in-[tbody]:has-aria-expanded:bg-neutral-800/70",
        "in-[tbody]:data-[state=selected]:bg-primary-50/70 dark:in-[tbody]:data-[state=selected]:bg-primary-950/50",
        className,
      )}
      {...props}
    />
  );
});
TableRow.displayName = "TableRow";

type SortDirection = "asc" | "desc" | "none";

type TableHeadProps = React.ComponentProps<"th"> & {
  sortDirection?: SortDirection;
  sortOptions?: SortDirection[];
  onSort?: (nextDirection: SortDirection) => void;
};

const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  (
    {
      className,
      sortDirection,
      sortOptions = ["asc", "desc", "none"],
      onSort,
      children,
      ...props
    },
    ref,
  ) => {
    const handleSortClick = React.useCallback(() => {
      if (!onSort || !sortDirection || sortOptions.length === 0) return;

      const currentIndex = sortOptions.indexOf(sortDirection);
      const nextIndex =
        currentIndex === -1 ? 0 : (currentIndex + 1) % sortOptions.length;

      onSort(sortOptions[nextIndex]!);
    }, [onSort, sortDirection, sortOptions]);

    return (
      <th
        ref={ref}
        data-slot="table-head"
        className={cn(
          "h-10 border-b border-neutral-200 bg-neutral-100 px-3 text-left align-middle font-medium whitespace-nowrap text-neutral-700 has-[[role=checkbox]]:pr-0 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200",
          "data-[column=actions]:w-px data-[column=actions]:border-l data-[column=actions]:border-l-neutral-200 data-[column=actions]:text-right data-[column=actions]:whitespace-nowrap dark:data-[column=actions]:border-l-neutral-700",
          className,
        )}
        {...props}
      >
        {onSort && sortDirection ? (
          <button
            type="button"
            onClick={handleSortClick}
            className="-ml-1 flex items-center gap-1.5 rounded-sm px-1 py-0.5 text-inherit transition-colors outline-none hover:bg-neutral-200/70 focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:hover:bg-neutral-700/70 dark:focus-visible:ring-primary-400/25"
          >
            {children}
            <div className="flex flex-col" aria-hidden="true">
              <ChevronUp
                className={cn("-mb-1.5 size-3.5 opacity-30", {
                  "opacity-100": sortDirection === "asc",
                })}
              />
              <ChevronDown
                className={cn("size-3.5 opacity-30", {
                  "opacity-100": sortDirection === "desc",
                })}
              />
            </div>
          </button>
        ) : (
          children
        )}
      </th>
    );
  },
);
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.ComponentProps<"td">
>(({ className, ...props }, ref) => {
  return (
    <td
      ref={ref}
      data-slot="table-cell"
      className={cn(
        "border-b border-neutral-200 px-3 py-2 align-middle whitespace-nowrap text-neutral-900 has-[[role=checkbox]]:pr-0 dark:border-neutral-800 dark:text-neutral-100",
        "data-[column=actions]:w-px data-[column=actions]:border-l data-[column=actions]:border-l-neutral-200 data-[column=actions]:text-right data-[column=actions]:whitespace-nowrap dark:data-[column=actions]:border-l-neutral-800",
        className,
      )}
      {...props}
    />
  );
});
TableCell.displayName = "TableCell";

const TableCaption = React.forwardRef<
  HTMLTableCaptionElement,
  React.ComponentProps<"caption">
>(({ className, ...props }, ref) => {
  return (
    <caption
      ref={ref}
      data-slot="table-caption"
      className={cn(
        "mt-4 text-sm text-neutral-500 dark:text-neutral-400",
        className,
      )}
      {...props}
    />
  );
});
TableCaption.displayName = "TableCaption";

export {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
};
export type { SortDirection, TableHeadProps, TableProps };
