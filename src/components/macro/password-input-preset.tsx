"use client";

import * as React from "react";

import { EyeIcon, EyeOffIcon } from "lucide-react";

import { type InputProps } from "../../components/micro/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "../../components/micro/input-group";
import { FieldPreset } from "./field-preset";

export type PasswordInputPresetProps = Omit<
  InputProps,
  "className" | "type"
> & {
  className?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  showError?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  toggleTestId?: string;
  showPasswordAriaLabel?: string;
  hidePasswordAriaLabel?: string;
  defaultVisible?: boolean;
};

const PasswordInputPreset = React.forwardRef<
  HTMLInputElement,
  PasswordInputPresetProps
>(
  (
    {
      label,
      description,
      errorMessage,
      showError = true,
      className,
      size,
      id,
      startAdornment,
      endAdornment,
      toggleTestId,
      showPasswordAriaLabel = "Show password",
      hidePasswordAriaLabel = "Hide password",
      defaultVisible = false,
      disabled,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const isInvalid = !!errorMessage;
    const [visible, setVisible] = React.useState(defaultVisible);

    const handleToggleVisibility = React.useCallback(() => {
      setVisible((prev) => !prev);
    }, []);

    return (
      <FieldPreset
        label={label}
        description={description}
        errorMessage={errorMessage}
        showError={showError}
        className={className}
        size={size}
        htmlFor={inputId}
      >
        <InputGroup size={size}>
          {startAdornment && (
            <InputGroupAddon align="start">
              {typeof startAdornment === "string" ? (
                <InputGroupText>{startAdornment}</InputGroupText>
              ) : (
                startAdornment
              )}
            </InputGroupAddon>
          )}
          <InputGroupInput
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            disabled={disabled}
            aria-invalid={isInvalid}
            {...(props as React.ComponentPropsWithoutRef<"input">)}
          />
          <InputGroupAddon align="end">
            {endAdornment &&
              (typeof endAdornment === "string" ? (
                <InputGroupText>{endAdornment}</InputGroupText>
              ) : (
                endAdornment
              ))}
            <InputGroupButton
              type="button"
              variant="ghost"
              icon
              disabled={disabled}
              data-testid={toggleTestId}
              onClick={handleToggleVisibility}
              aria-label={
                visible ? hidePasswordAriaLabel : showPasswordAriaLabel
              }
              aria-pressed={visible}
              className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
            >
              {visible ? (
                <EyeOffIcon aria-hidden="true" />
              ) : (
                <EyeIcon aria-hidden="true" />
              )}
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </FieldPreset>
    );
  },
);

PasswordInputPreset.displayName = "PasswordInputPreset";

export { PasswordInputPreset };
