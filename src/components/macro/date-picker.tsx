"use client";

import * as React from "react";

import { cva } from "class-variance-authority";
import { CalendarIcon } from "lucide-react";
import { type DateRange, type Locale, type Matcher } from "react-day-picker";

import { Button } from "../../components/micro/button";
import { Calendar } from "../../components/micro/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../components/micro/popover";
import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";
import { FieldPreset } from "./field-preset";

type DatePickerLabels = {
  placeholderSingle?: string;
  placeholderRange?: string;
  cancel?: string;
  confirm?: string;
};

type DatePickerBaseProps = {
  mode?: "single" | "range";
  size?: Size;
  placeholder?: string;
  disabled?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  showError?: boolean;
  id?: string;
  name?: string;
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  "data-testid"?: string;
  className?: string;
  numberOfMonths?: number;
  captionLayout?: "label" | "dropdown" | "dropdown-months" | "dropdown-years";
  locale?: Partial<Locale>;
  disabledDates?: Matcher | Matcher[];
  startMonth?: Date;
  endMonth?: Date;
  defaultMonth?: Date;
  labels?: DatePickerLabels;
};

type DatePickerSingleProps = DatePickerBaseProps & {
  mode?: "single";
  value?: Date;
  onValueChange?: (date: Date | undefined) => void;
  rangeValue?: never;
  onRangeChange?: never;
};

type DatePickerRangeProps = DatePickerBaseProps & {
  mode: "range";
  value?: DateRange;
  onValueChange?: (range: DateRange | undefined) => void;
};

type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

const triggerVariants = cva(
  "inline-flex min-w-0 items-center justify-start rounded-lg border border-neutral-200 bg-white font-normal whitespace-nowrap text-neutral-900 transition-colors outline-none select-none hover:border-neutral-300 focus-visible:border-primary-600 focus-visible:ring-3 focus-visible:ring-primary-500/20 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive-500 aria-invalid:focus-visible:border-destructive-600 aria-invalid:focus-visible:ring-3 aria-invalid:focus-visible:ring-destructive-500/20 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:border-neutral-700 dark:focus-visible:border-primary-400 dark:focus-visible:ring-primary-400/25 dark:aria-invalid:border-destructive-500 dark:aria-invalid:focus-visible:border-destructive-400 dark:aria-invalid:focus-visible:ring-destructive-400/25 [:where(&>svg)]:size-4 [:where(&>svg)]:shrink-0",
  {
    variants: {
      size: {
        sm: "h-7 gap-1 px-2 py-0.5 text-xs [:where(&>svg)]:size-3.5",
        md: "h-8 gap-1.5 px-2.5 py-1 text-sm",
        lg: "h-9 gap-2 px-3 py-1.5 text-sm",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const fmt = (
  date: Date,
  opts: Intl.DateTimeFormatOptions,
  localeCode?: string,
) => new Intl.DateTimeFormat(localeCode ?? "en-US", opts).format(date);

function formatTriggerLabel(
  mode: "single" | "range",
  value: Date | undefined,
  rangeValue: DateRange | undefined,
  placeholder: string,
  localeCode?: string,
): string {
  if (mode === "single") {
    return value
      ? fmt(
          value,
          { month: "short", day: "numeric", year: "numeric" },
          localeCode,
        )
      : placeholder;
  }
  if (!rangeValue?.from) return placeholder;
  const fromStr = fmt(
    rangeValue.from,
    { month: "short", day: "numeric" },
    localeCode,
  );
  if (!rangeValue.to) return `${fromStr} – ...`;
  const toStr = fmt(
    rangeValue.to,
    { month: "short", day: "numeric", year: "numeric" },
    localeCode,
  );
  return `${fromStr} – ${toStr}`;
}

const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      mode = "single",
      value: valueProp,
      onValueChange,
      size = "md",
      placeholder,
      disabled,
      label,
      description,
      errorMessage,
      showError = true,
      id,
      name,
      onBlur,
      "data-testid": dataTestId,
      className,
      numberOfMonths,
      captionLayout,
      locale,
      disabledDates,
      startMonth,
      endMonth,
      defaultMonth,
      labels,
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const triggerId = id ?? generatedId;
    const isInvalid = !!errorMessage;

    const singleValue =
      mode === "single" ? (valueProp as Date | undefined) : undefined;
    const rangeValue =
      mode === "range" ? (valueProp as DateRange | undefined) : undefined;

    const [open, setOpen] = React.useState(false);
    const [tempValue, setTempValue] = React.useState<Date | undefined>(
      singleValue,
    );
    const [tempRange, setTempRange] = React.useState<DateRange | undefined>(
      rangeValue,
    );

    const handleOpenChange = React.useCallback(
      (nextOpen: boolean) => {
        if (nextOpen) {
          setTempValue(singleValue);
          setTempRange(rangeValue);
        }
        setOpen(nextOpen);
      },
      [singleValue, rangeValue],
    );

    const defaultPlaceholder =
      placeholder ??
      (mode === "range"
        ? (labels?.placeholderRange ?? "Pick a date range")
        : (labels?.placeholderSingle ?? "Pick a date"));

    const triggerLabel = formatTriggerLabel(
      mode,
      singleValue,
      rangeValue,
      defaultPlaceholder,
      locale?.code,
    );

    const hasValue =
      mode === "single"
        ? !!singleValue
        : !!(rangeValue?.from ?? rangeValue?.to);

    const handleCancel = React.useCallback(() => setOpen(false), []);

    const handleConfirm = React.useCallback(() => {
      if (mode === "single") {
        (onValueChange as ((date: Date | undefined) => void) | undefined)?.(
          tempValue,
        );
      } else {
        (
          onValueChange as ((range: DateRange | undefined) => void) | undefined
        )?.(tempRange);
      }
      setOpen(false);
    }, [mode, onValueChange, tempValue, tempRange]);

    return (
      <FieldPreset
        label={label}
        description={description}
        errorMessage={errorMessage}
        showError={showError}
        className={className}
        orientation="vertical"
        htmlFor={triggerId}
        size={size}
      >
        <Popover open={open} onOpenChange={handleOpenChange}>
          <PopoverTrigger
            ref={ref}
            type="button"
            id={triggerId}
            name={name}
            data-testid={dataTestId}
            onBlur={onBlur}
            disabled={disabled}
            aria-invalid={isInvalid || undefined}
            className={cn(triggerVariants({ size }), {
              "text-neutral-500 dark:text-neutral-400": !hasValue,
            })}
          >
            <CalendarIcon
              aria-hidden="true"
              className="text-neutral-500 dark:text-neutral-400"
            />
            <span className="min-w-0 flex-1 truncate text-left">
              {triggerLabel}
            </span>
          </PopoverTrigger>

          <PopoverContent
            side="bottom"
            align="start"
            sideOffset={4}
            className="w-auto p-0"
          >
            {mode === "single" ? (
              <Calendar
                mode="single"
                size={size}
                locale={locale}
                numberOfMonths={numberOfMonths}
                captionLayout={captionLayout}
                disabled={disabledDates}
                startMonth={startMonth}
                endMonth={endMonth}
                defaultMonth={defaultMonth ?? singleValue}
                selected={tempValue}
                onSelect={setTempValue}
              />
            ) : (
              <Calendar
                mode="range"
                size={size}
                locale={locale}
                numberOfMonths={numberOfMonths ?? 2}
                captionLayout={captionLayout}
                disabled={disabledDates}
                startMonth={startMonth}
                endMonth={endMonth}
                defaultMonth={defaultMonth ?? rangeValue?.from}
                selected={tempRange}
                onSelect={setTempRange}
              />
            )}
            <div className="flex items-center justify-end gap-2 px-3 pt-1 pb-3">
              <Button
                type="button"
                variant="outline"
                color="secondary"
                size={size}
                onClick={handleCancel}
              >
                {labels?.cancel ?? "Cancel"}
              </Button>
              <Button type="button" size={size} onClick={handleConfirm}>
                {labels?.confirm ?? "Apply"}
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </FieldPreset>
    );
  },
);
DatePicker.displayName = "DatePicker";

export { DatePicker };
export type { DatePickerLabels, DatePickerProps };
