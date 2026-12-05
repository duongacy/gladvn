"use client";

import * as React from "react";

import {
  Combobox,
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
  ComboboxList,
  ComboboxValue,
  useComboboxContext,
} from "../../components/micro/combobox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "../../components/micro/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "../../components/micro/input-group";
import { type Size } from "../../lib/types";

export type ComboboxOption = {
  label: string;
  value: string;
  disabled?: boolean;
};

type ComboboxPresetBaseProps = {
  options: ComboboxOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  loadingPlaceholder?: string;
  emptyText?: string;
  className?: string;
  disabled?: boolean;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  showError?: boolean;
  id?: string;
  name?: string;
  size?: Size;
  inputValue?: string;
  onInputValueChange?: (value: string) => void;
  filter?: null | ((option: ComboboxOption, query: string) => boolean);
  onBlur?: React.FocusEventHandler<HTMLInputElement>;
  "data-testid"?: string;
  triggerAriaLabel?: string;
  clearAriaLabel?: string;
  inputAriaLabel?: string;
};

type ComboboxPresetSingleProps = ComboboxPresetBaseProps & {
  multiple?: false;
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (value: string | null) => void;
};

type ComboboxPresetMultipleProps = ComboboxPresetBaseProps & {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
};

export type ComboboxPresetProps =
  | ComboboxPresetSingleProps
  | ComboboxPresetMultipleProps;

const ComboboxPreset = React.forwardRef<HTMLInputElement, ComboboxPresetProps>(
  (
    {
      options,
      value,
      defaultValue,
      onValueChange,
      placeholder = "Select an option",
      searchPlaceholder,
      loadingPlaceholder = "Loading...",
      emptyText = "No results found.",
      className,
      disabled,
      label,
      description,
      errorMessage,
      showError = true,
      id,
      name,
      size = "md",
      multiple,
      inputValue,
      onInputValueChange,
      filter,
      onBlur,
      "data-testid": dataTestId,
      triggerAriaLabel,
      clearAriaLabel = "Clear selection",
      inputAriaLabel,
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const descriptionId = description ? `${inputId}-description` : undefined;
    const errorId = errorMessage ? `${inputId}-error` : undefined;

    const ariaDescribedBy =
      [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

    const labelText = typeof label === "string" ? label : undefined;
    const resolvedTriggerAriaLabel =
      triggerAriaLabel ??
      (labelText ? `Toggle ${labelText}` : "Toggle options");
    const resolvedInputAriaLabel =
      inputAriaLabel ?? (!label ? (placeholder || "Select an option") : undefined);

    const optionsMap = React.useMemo(
      () => new Map(options.map((o) => [o.value, o])),
      [options],
    );

    const itemValues = React.useMemo(
      () => options.map((o) => o.value),
      [options],
    );

    const hasUnresolvedSingleValue =
      !multiple &&
      typeof value === "string" &&
      value.length > 0 &&
      !optionsMap.has(value);

    const resolvedPlaceholder = hasUnresolvedSingleValue
      ? loadingPlaceholder
      : placeholder || searchPlaceholder;

    const itemToStringLabel = React.useCallback(
      (val: unknown) => {
        if (typeof val !== "string") return "";
        return optionsMap.get(val)?.label ?? "";
      },
      [optionsMap],
    );

    const resolvedFilter = React.useMemo(() => {
      if (filter === null) return null;
      if (typeof filter === "function") {
        return (val: string, query: string) => {
          const option = optionsMap.get(val);
          return option ? filter(option, query) : false;
        };
      }
      return inputValue !== undefined || onInputValueChange !== undefined
        ? null
        : undefined;
    }, [filter, inputValue, onInputValueChange, optionsMap]);

    return (
      <Field
        className={className}
        error={!!errorMessage}
        size={size}
        orientation="vertical"
      >
        {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
        <FieldContent>
          <Combobox
            name={name}
            size={size}
            items={itemValues}
            filter={resolvedFilter as never}
            itemToStringLabel={itemToStringLabel}
            value={value as never}
            defaultValue={defaultValue as never}
            onValueChange={onValueChange as never}
            disabled={disabled}
            multiple={multiple as never}
            inputValue={inputValue}
            onInputValueChange={onInputValueChange}
            className="flex flex-col"
          >
            <ComboboxPresetInner
              ref={ref}
              inputId={inputId}
              size={size}
              placeholder={resolvedPlaceholder}
              ariaInvalid={!!errorMessage || undefined}
              ariaDescribedBy={ariaDescribedBy}
              disabled={disabled}
              multiple={!!multiple}
              optionsMap={optionsMap}
              onBlur={onBlur}
              dataTestId={dataTestId}
              triggerAriaLabel={resolvedTriggerAriaLabel}
              clearAriaLabel={clearAriaLabel}
              inputAriaLabel={resolvedInputAriaLabel}
              loadingPlaceholder={loadingPlaceholder}
            />

            <ComboboxContent>
              <ComboboxEmpty>{emptyText}</ComboboxEmpty>
              <ComboboxList>
                <ComboboxGroup>
                  <ComboboxCollection>
                    {(val: string) => {
                      const option = optionsMap.get(val);
                      if (!option) return null;
                      return (
                        <ComboboxItem
                          key={option.value}
                          value={option.value}
                          disabled={option.disabled}
                        >
                          {option.label}
                        </ComboboxItem>
                      );
                    }}
                  </ComboboxCollection>
                </ComboboxGroup>
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </FieldContent>
        {description && (
          <FieldDescription id={descriptionId}>{description}</FieldDescription>
        )}
        {showError && errorMessage && (
          <FieldError id={errorId}>{errorMessage}</FieldError>
        )}
      </Field>
    );
  },
);
ComboboxPreset.displayName = "ComboboxPreset";

export { ComboboxPreset };

const ComboboxPresetInner = React.forwardRef<
  HTMLInputElement,
  {
    inputId: string;
    size: Size;
    placeholder?: string;
    ariaInvalid?: boolean;
    ariaDescribedBy?: string;
    disabled?: boolean;
    multiple: boolean;
    optionsMap: ReadonlyMap<string, ComboboxOption>;
    onBlur?: React.FocusEventHandler<HTMLInputElement>;
    dataTestId?: string;
    triggerAriaLabel: string;
    clearAriaLabel: string;
    inputAriaLabel?: string;
    loadingPlaceholder: string;
  }
>(
  (
    {
      inputId,
      size,
      placeholder,
      ariaInvalid,
      ariaDescribedBy,
      disabled,
      multiple,
      optionsMap,
      onBlur,
      dataTestId,
      triggerAriaLabel,
      clearAriaLabel,
      inputAriaLabel,
      loadingPlaceholder,
    },
    ref,
  ) => {
    const { setAnchor } = useComboboxContext();

    if (multiple) {
      return (
        <ComboboxChips ref={setAnchor} size={size}>
          <ComboboxValue>
            {(values: string[]) => (
              <React.Fragment>
                {(values ?? []).map((v) => {
                  const opt = optionsMap.get(v);
                  const chipLabel = opt?.label ?? loadingPlaceholder;
                  return (
                    <ComboboxChip
                      key={v}
                      value={v}
                      removeLabel={`Remove ${chipLabel}`}
                    >
                      {chipLabel}
                    </ComboboxChip>
                  );
                })}
                <ComboboxChipsInput
                  ref={ref}
                  id={inputId}
                  data-testid={dataTestId}
                  onBlur={onBlur}
                  placeholder={(values ?? []).length > 0 ? "" : placeholder}
                  aria-label={inputAriaLabel}
                  aria-invalid={ariaInvalid}
                  aria-describedby={ariaDescribedBy}
                  disabled={disabled}
                />
              </React.Fragment>
            )}
          </ComboboxValue>
        </ComboboxChips>
      );
    }

    return (
      <InputGroup ref={setAnchor} size={size}>
        <ComboboxInput
          ref={ref}
          id={inputId}
          data-testid={dataTestId}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-label={inputAriaLabel}
          aria-invalid={ariaInvalid}
          aria-describedby={ariaDescribedBy}
          render={<InputGroupInput disabled={disabled} />}
        />
        <InputGroupAddon align="end" className="h-full gap-0.5 py-0 pr-1">
          <ComboboxDropdownIcon
            aria-label={triggerAriaLabel}
            className="group-has-[[data-slot=combobox-clear][data-visible]]/input-group:hidden"
            disabled={disabled}
          />
          <ComboboxClear aria-label={clearAriaLabel} disabled={disabled} />
        </InputGroupAddon>
      </InputGroup>
    );
  },
);
ComboboxPresetInner.displayName = "ComboboxPresetInner";
