"use client";

import * as React from "react";

import { type VariantProps, cva } from "class-variance-authority";
import {
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "lucide-react";
import {
  type DayButton,
  DayPicker,
  type Locale,
  getDefaultClassNames,
} from "react-day-picker";

import { buttonVariants } from "../../components/micro/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "../../components/micro/select";
import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";

function getDropdownLabel(
  options: Array<{ value: number | string; label: string }> | undefined,
  value: number | string | readonly string[] | undefined,
  locale?: Partial<Locale>,
): string {
  const valueStr = Array.isArray(value)
    ? (value as string[])[0]
    : value?.toString();
  const selected = options?.find((o) => o.value.toString() === valueStr);
  if (!selected) return "";
  const isMonth = options?.length === 12;
  if (isMonth && selected.value !== undefined) {
    return new Date(2000, Number(selected.value), 1).toLocaleString(
      locale?.code,
      { month: "short" },
    );
  }
  return selected.label;
}

const calendarVariants = cva(
  "group/calendar bg-white p-2 text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent dark:in-data-[slot=card-content]:bg-transparent dark:in-data-[slot=popover-content]:bg-transparent",
  {
    variants: {
      size: {
        sm: "calendar-sm",
        md: "calendar-md",
        lg: "calendar-lg",
      },
    },
  },
);

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  size = "md",
  ...props
}: React.ComponentProps<typeof DayPicker> &
  Omit<VariantProps<typeof calendarVariants>, "size"> & {
    size?: Size;
    buttonVariant?: VariantProps<typeof buttonVariants>["variant"];
  }) {
  const defaultClassNames = getDefaultClassNames();

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(calendarVariants({ size }), className)}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (month) =>
          month.toLocaleString(locale?.code, { month: "long" }),
        ...formatters,
      }}
      classNames={{
        root: cn("w-fit", defaultClassNames.root),
        months: cn(
          "relative flex flex-col gap-4 sm:flex-row",
          defaultClassNames.months,
        ),
        month: cn("flex flex-col gap-4", defaultClassNames.month),
        nav: cn(
          "pointer-events-none absolute inset-x-0 top-0 flex h-8 items-center justify-between group-[.calendar-sm]/calendar:h-7 group-[.calendar-lg]/calendar:h-9",
          defaultClassNames.nav,
        ),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant, color: "secondary", size }),
          "pointer-events-auto aspect-square p-0 select-none aria-disabled:pointer-events-none aria-disabled:opacity-50",
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant, color: "secondary", size }),
          "pointer-events-auto aspect-square p-0 select-none aria-disabled:pointer-events-none aria-disabled:opacity-50",
          defaultClassNames.button_next,
        ),
        month_caption: cn(
          "flex h-8 items-center justify-center px-8 group-[.calendar-sm]/calendar:h-7 group-[.calendar-sm]/calendar:px-7 group-[.calendar-lg]/calendar:h-9 group-[.calendar-lg]/calendar:px-9",
          defaultClassNames.month_caption,
        ),
        dropdowns: cn(
          "flex h-7 items-center justify-center gap-0 group-[.calendar-sm]/calendar:h-6 group-[.calendar-lg]/calendar:h-8",
          defaultClassNames.dropdowns,
        ),
        dropdown_root: cn(
          "relative flex items-center justify-center",
          defaultClassNames.dropdown_root,
        ),
        dropdown: cn(defaultClassNames.dropdown),
        caption_label: cn(
          "px-2 font-semibold text-neutral-900 select-none dark:text-neutral-100",
          {
            "text-sm group-[.calendar-sm]/calendar:text-xs group-[.calendar-lg]/calendar:text-base":
              captionLayout === "label",
            "flex items-center gap-1 rounded-md text-sm group-[.calendar-sm]/calendar:text-xs group-[.calendar-lg]/calendar:text-base [:where(&>svg)]:size-3.5 [:where(&>svg)]:text-neutral-500 dark:[:where(&>svg)]:text-neutral-400":
              captionLayout !== "label",
          },
          defaultClassNames.caption_label,
        ),
        month_grid: cn("border-collapse", defaultClassNames.month_grid),
        weekdays: cn("flex gap-1", defaultClassNames.weekdays),
        weekday: cn(
          "flex-1 rounded-md text-xs font-medium text-neutral-500 select-none dark:text-neutral-400 group-[.calendar-lg]/calendar:text-sm",
          defaultClassNames.weekday,
        ),
        week: cn("mt-2 flex gap-1", defaultClassNames.week),
        week_number_header: cn(
          "w-7 select-none group-[.calendar-sm]/calendar:w-6 group-[.calendar-lg]/calendar:w-8",
          defaultClassNames.week_number_header,
        ),
        week_number: cn(
          "text-xs text-neutral-500 select-none dark:text-neutral-400 group-[.calendar-lg]/calendar:text-sm",
          defaultClassNames.week_number,
        ),
        day: cn(
          "group/day relative aspect-square h-full rounded-md p-0 text-center select-none",
          defaultClassNames.day,
        ),
        day_button: cn(defaultClassNames.day_button),
        range_start: cn(
          "relative isolate z-0 rounded-md bg-neutral-100 dark:bg-neutral-800",
          defaultClassNames.range_start,
        ),
        range_middle: cn(
          "rounded-md bg-neutral-100 dark:bg-neutral-800",
          defaultClassNames.range_middle,
        ),
        range_end: cn(
          "relative isolate z-0 rounded-md bg-neutral-100 dark:bg-neutral-800",
          defaultClassNames.range_end,
        ),
        today: cn(
          "rounded-md bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100",
          defaultClassNames.today,
        ),
        outside: cn(
          "text-neutral-400 aria-selected:text-neutral-400 dark:text-neutral-500 dark:aria-selected:text-neutral-500",
          defaultClassNames.outside,
        ),
        disabled: cn(
          "text-neutral-400 opacity-50 dark:text-neutral-500",
          defaultClassNames.disabled,
        ),
        hidden: cn("invisible", defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return (
            <div
              data-slot="calendar"
              ref={rootRef}
              className={cn(className)}
              {...props}
            />
          );
        },
        Dropdown: ({
          value,
          onChange,
          options,
          disabled,
          "aria-label": ariaLabel,
          name,
        }) => {
          return (
            <Select
              value={value?.toString()}
              disabled={disabled}
              onValueChange={(newVal) => {
                const event = {
                  target: { value: newVal, name },
                } as React.ChangeEvent<HTMLSelectElement>;
                onChange?.(event);
              }}
            >
              <SelectTrigger
                size={size}
                aria-label={ariaLabel}
                className="w-fit min-w-0 border-none bg-transparent px-1 font-medium focus-visible:ring-0 dark:bg-transparent [&_[data-slot=select-value]]:w-auto"
              >
                <span
                  data-slot="select-value"
                  className="flex flex-1 text-left"
                >
                  {getDropdownLabel(options, value, locale)}
                </span>
              </SelectTrigger>
              <SelectContent>
                {options?.map((option) => {
                  const isMonth = options?.length === 12;
                  let shortLabel = option.label;
                  if (isMonth && option.value !== undefined) {
                    const monthDate = new Date(2000, Number(option.value), 1);
                    shortLabel = monthDate.toLocaleString(locale?.code, {
                      month: "short",
                    });
                  }
                  return (
                    <SelectItem
                      key={option.value}
                      value={option.value.toString()}
                      disabled={option.disabled}
                    >
                      {shortLabel}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          );
        },
        Chevron: ({ className, orientation, ...props }) => {
          const sizeClasses =
            "size-5 group-[.calendar-sm]/calendar:size-4 group-[.calendar-lg]/calendar:size-6";
          if (orientation === "left") {
            return (
              <ChevronLeftIcon
                aria-hidden="true"
                className={cn(sizeClasses, "rtl:rotate-180", className)}
                strokeWidth={2.5}
                {...props}
              />
            );
          }

          if (orientation === "right") {
            return (
              <ChevronRightIcon
                aria-hidden="true"
                className={cn(sizeClasses, "rtl:rotate-180", className)}
                strokeWidth={2.5}
                {...props}
              />
            );
          }

          return (
            <ChevronDownIcon
              aria-hidden="true"
              className={cn(sizeClasses, className)}
              strokeWidth={2.5}
              {...props}
            />
          );
        },
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className="flex size-7 items-center justify-center text-center group-[.calendar-sm]/calendar:size-6 group-[.calendar-lg]/calendar:size-8">
                {children}
              </div>
            </td>
          );
        },
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <button
      ref={ref}
      type="button"
      data-slot="calendar-day-button"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(
        "relative isolate z-10 flex aspect-square size-7 flex-col items-center justify-center gap-1 rounded-md text-sm leading-none font-normal transition-colors outline-none select-none",
        "group-[.calendar-sm]/calendar:size-6 group-[.calendar-sm]/calendar:text-xs group-[.calendar-lg]/calendar:size-8",
        "hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-neutral-100",
        "focus-visible:ring-3 focus-visible:ring-primary-500/20 dark:focus-visible:ring-primary-400/25",
        "disabled:pointer-events-none disabled:opacity-50",
        "group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-3 group-data-[focused=true]/day:ring-primary-500/20 dark:group-data-[focused=true]/day:ring-primary-400/25",
        "data-[selected-single=true]:bg-primary-600 data-[selected-single=true]:text-white data-[selected-single=true]:hover:bg-primary-700 dark:data-[selected-single=true]:bg-primary-600 dark:data-[selected-single=true]:text-white dark:data-[selected-single=true]:hover:bg-primary-500",
        "data-[range-start=true]:bg-primary-600 data-[range-start=true]:text-white dark:data-[range-start=true]:bg-primary-600 dark:data-[range-start=true]:text-white",
        "data-[range-end=true]:bg-primary-600 data-[range-end=true]:text-white dark:data-[range-end=true]:bg-primary-600 dark:data-[range-end=true]:text-white",
        "data-[range-middle=true]:bg-neutral-100 data-[range-middle=true]:text-neutral-900 dark:data-[range-middle=true]:bg-neutral-800 dark:data-[range-middle=true]:text-neutral-100",
        className,
      )}
      {...props}
    />
  );
}

Calendar.displayName = "Calendar";
CalendarDayButton.displayName = "CalendarDayButton";

export { Calendar, CalendarDayButton };
