"use client";

import * as React from "react";

import { EyeIcon, EyeOffIcon } from "lucide-react";

import { Input, type InputProps } from "../../components/micro/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "../../components/micro/input-group";
import { FieldPreset } from "./field-preset";

export type InputPresetProps = Omit<InputProps, "className"> & {
  className?: string;
  label?: React.ReactNode;
  description?: React.ReactNode;
  errorMessage?: React.ReactNode;
  showError?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
};

export const InputPreset = React.forwardRef<HTMLInputElement, InputPresetProps>(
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
      type,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id || generatedId;
    const isInvalid = !!errorMessage;

    const isPasswordType = type === "password";
    const [showPassword, setShowPassword] = React.useState(false);

    const handleTogglePassword = React.useCallback(() => {
      setShowPassword((prev) => !prev);
    }, []);

    const actualType = isPasswordType
      ? showPassword
        ? "text"
        : "password"
      : type;

    const passwordToggleAdornment = isPasswordType ? (
      <InputGroupButton
        type="button"
        variant="ghost"
        icon
        onClick={handleTogglePassword}
        aria-label={showPassword ? "Hide password" : "Show password"}
        aria-pressed={showPassword}
        className="text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
      >
        {showPassword ? (
          <EyeOffIcon aria-hidden="true" />
        ) : (
          <EyeIcon aria-hidden="true" />
        )}
      </InputGroupButton>
    ) : null;

    const combinedEndAdornment =
      endAdornment || passwordToggleAdornment ? (
        <>
          {endAdornment &&
            (typeof endAdornment === "string" ? (
              <InputGroupText>{endAdornment}</InputGroupText>
            ) : (
              endAdornment
            ))}
          {passwordToggleAdornment}
        </>
      ) : null;

    const hasAdornments = !!startAdornment || !!combinedEndAdornment;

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
        {hasAdornments ? (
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
              aria-invalid={isInvalid}
              type={actualType}
              {...(props as React.ComponentPropsWithoutRef<"input">)}
            />
            {combinedEndAdornment && (
              <InputGroupAddon align="end">
                {combinedEndAdornment}
              </InputGroupAddon>
            )}
          </InputGroup>
        ) : (
          <Input
            ref={ref}
            id={inputId}
            size={size}
            type={actualType}
            aria-invalid={isInvalid}
            {...props}
          />
        )}
      </FieldPreset>
    );
  },
);

InputPreset.displayName = "InputPreset";
