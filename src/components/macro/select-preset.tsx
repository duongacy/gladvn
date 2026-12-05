"use client";

import * as React from "react";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "../../components/micro/select";
import { type Size } from "../../lib/types";
import { FieldPreset } from "./field-preset";

type SelectPresetOption = {
  value: string;
  label: React.ReactNode;
  dropdownLabel?: React.ReactNode;
  disabled?: boolean;
  group?: string;
};

type SelectPresetProps = {
  options: SelectPresetOption[];
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: Size;
  disabled?: boolean;
  className?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  showError?: boolean;
  id?: string;
  name?: string;
  onBlur?: React.FocusEventHandler<HTMLButtonElement>;
  "data-testid"?: string;
  prefix?: React.ReactNode;
  leadingIcon?: React.ReactNode;
};

const SelectPreset = React.forwardRef<
  React.ComponentRef<typeof SelectTrigger>,
  SelectPresetProps
>(
  (
    {
      options,
      placeholder,
      value,
      defaultValue,
      onValueChange,
      size,
      disabled,
      className,
      label,
      description,
      errorMessage,
      showError = true,
      id,
      name,
      onBlur,
      "data-testid": dataTestId,
      prefix,
      leadingIcon,
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const leading = prefix ?? leadingIcon;

    const handleValueChange = React.useCallback(
      (v: string | null) => {
        if (v !== null) onValueChange?.(v);
      },
      [onValueChange],
    );

    const itemsMap = React.useMemo(
      () => Object.fromEntries(options.map((opt) => [opt.value, opt.label])),
      [options],
    );

    const groupedEntries = React.useMemo(() => {
      const groups = new Map<string | undefined, SelectPresetOption[]>();
      for (const opt of options) {
        const key = opt.group;
        const list = groups.get(key);
        if (list) {
          list.push(opt);
        } else {
          groups.set(key, [opt]);
        }
      }
      return Array.from(groups.entries());
    }, [options]);

    return (
      <FieldPreset
        label={label}
        description={description}
        errorMessage={errorMessage}
        showError={showError}
        className={className}
        orientation="vertical"
        htmlFor={inputId}
        size={size}
      >
        <Select
          name={name}
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange ? handleValueChange : undefined}
          disabled={disabled}
          items={itemsMap}
        >
          <SelectTrigger
            ref={ref}
            id={inputId}
            size={size}
            data-testid={dataTestId}
            onBlur={onBlur}
            aria-invalid={!!errorMessage || undefined}
          >
            {leading && (
              <span
                data-slot="select-prefix"
                className="flex shrink-0 items-center text-neutral-500 dark:text-neutral-400 [:where(&_svg)]:size-4"
              >
                {leading}
              </span>
            )}
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>

          <SelectContent>
            {groupedEntries.map(([groupLabel, opts]) => {
              if (groupLabel) {
                return (
                  <SelectGroup key={groupLabel}>
                    <SelectLabel>{groupLabel}</SelectLabel>
                    {opts.map((opt) => (
                      <SelectItem
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                      >
                        {opt.dropdownLabel || opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                );
              }

              return opts.map((opt) => (
                <SelectItem
                  key={opt.value}
                  value={opt.value}
                  disabled={opt.disabled}
                >
                  {opt.dropdownLabel || opt.label}
                </SelectItem>
              ));
            })}
          </SelectContent>
        </Select>
      </FieldPreset>
    );
  },
);
SelectPreset.displayName = "SelectPreset";

export { SelectPreset };
export type { SelectPresetOption, SelectPresetProps };
