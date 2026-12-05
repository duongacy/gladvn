"use client";

import * as React from "react";

import { Label } from "../../components/micro/label";
import {
  RadioGroup,
  RadioGroupIndicator,
  RadioGroupItem,
} from "../../components/micro/radio-group";
import { type Size } from "../../lib/types";
import { cn } from "../../lib/utils";
import { FieldPreset } from "./field-preset";

export type RadioGroupOption = {
  label: React.ReactNode;
  value: string;
  description?: React.ReactNode;
  disabled?: boolean;
};

export type RadioGroupPresetProps = Omit<
  React.ComponentProps<typeof RadioGroup>,
  "className"
> & {
  className?: string;
  options: RadioGroupOption[];
  orientation?: "vertical" | "horizontal";
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  showError?: boolean;
  size?: Size;
};

const RadioGroupPreset = React.forwardRef<
  React.ComponentRef<typeof RadioGroup>,
  RadioGroupPresetProps
>(
  (
    {
      options,
      orientation = "vertical",
      label,
      description,
      errorMessage,
      showError = true,
      className,
      id,
      size = "md",
      ...radioGroupProps
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;

    return (
      <FieldPreset
        size={size}
        label={label}
        description={description}
        errorMessage={errorMessage}
        showError={showError}
        className={className}
        htmlFor={inputId}
      >
        <RadioGroup
          ref={ref}
          id={inputId}
          size={size}
          className={cn("flex", {
            "flex-col gap-2": orientation === "vertical",
            "flex-row flex-wrap gap-4": orientation !== "vertical",
          })}
          aria-invalid={!!errorMessage}
          {...radioGroupProps}
        >
          {options.map((option) => (
            <div key={option.value} className="flex items-start gap-3">
              <div className="flex items-center leading-snug">
                &#8203;
                <RadioGroupItem
                  value={option.value}
                  id={`${inputId}-${option.value}`}
                  disabled={option.disabled}
                >
                  <RadioGroupIndicator />
                </RadioGroupItem>
              </div>
              <div className="flex flex-col gap-1">
                <Label
                  htmlFor={`${inputId}-${option.value}`}
                  className={cn("cursor-pointer leading-snug font-normal", {
                    "cursor-not-allowed opacity-50": option.disabled,
                  })}
                >
                  {option.label}
                </Label>
                {option.description && (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    {option.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </RadioGroup>
      </FieldPreset>
    );
  },
);
RadioGroupPreset.displayName = "RadioGroupPreset";

export { RadioGroupPreset };
